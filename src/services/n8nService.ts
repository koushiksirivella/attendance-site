// n8n Service: Manages Webhook Triggers and Workflow Communication with Local n8n Instance (localhost:5678)

export interface N8nAlertPayload {
  studentId: string;
  studentName: string;
  rollNumber: string;
  branch?: string;
  section?: string;
  className?: string;
  gender?: string;
  date: string;
  time?: string;
  periodName?: string;
  periodTiming?: string;
  parentName?: string;
  parentPhone: string;
  shouldCall?: boolean;
  enableVoice?: boolean;
  actionType?: string;
  teluguScript?: string;
  englishScript?: string;
  smsMessage?: string;
  source: 'attendance_site';
  timestamp: string;
}

export interface N8nWebhookResponse {
  success: boolean;
  status: string;
  action?: string;
  message?: string;
  requiredMessage?: string;
  detailedAlert?: string;
  whatsappMessage?: string;
  studentName?: string;
  rollNumber?: string;
  className?: string;
  date?: string;
  time?: string;
  parentPhone?: string;
  chatId?: string;
  shouldCall?: boolean;
  callStatus?: string;
  voiceFeature?: {
    enabled: boolean;
    englishVoiceText?: string;
    teluguVoiceText?: string;
    audioSpeed?: number;
    pitch?: number;
    mode?: string;
  };
  voicePrompt?: string;
  voiceTelugu?: string;
  n8nExecutionId?: string;
  processedAt?: string;
}

export const checkLocalN8nStatus = async (baseUrl: string = 'http://localhost:5678'): Promise<{ online: boolean; message: string }> => {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);

    // Test health endpoint or root of n8n
    const response = await fetch(`${baseUrl}/healthz`, {
      method: 'GET',
      mode: 'cors',
      signal: controller.signal,
    }).catch(async () => {
      // If /healthz fails or has CORS, try a no-cors ping
      return await fetch(`${baseUrl}`, { method: 'HEAD', mode: 'no-cors' });
    });

    clearTimeout(timeoutId);

    if (response) {
      return { online: true, message: 'n8n is running locally on port 5678!' };
    }
    return { online: false, message: 'Could not reach n8n. Is it started?' };
  } catch (error: any) {
    return {
      online: false,
      message: error.name === 'AbortError' ? 'Connection timed out' : 'n8n service not running on localhost:5678',
    };
  }
};

export const dispatchAlertToN8n = async (
  webhookUrl: string,
  payload: N8nAlertPayload
): Promise<N8nWebhookResponse> => {
  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`n8n webhook returned status ${response.status}`);
    }

    const data = await response.json().catch(() => ({ status: 'received' }));
    return {
      success: true,
      status: data.status || 'dispatched',
      message: data.message || 'Triggered n8n workflow successfully!',
      n8nExecutionId: data.executionId || data.id,
      ...data,
    };
  } catch (err: any) {
    console.warn('n8n Webhook dispatch error:', err.message);
    return {
      success: false,
      status: 'failed',
      message: err.message || 'Failed to dispatch to n8n webhook',
    };
  }
};

// Complete pre-configured n8n workflow ready to import into n8n
export const N8N_WORKFLOW_TEMPLATE = {
  name: "MIC College Attendance Absent Alert & Telugu Call Workflow",
  nodes: [
    {
      parameters: {
        httpMethod: "POST",
        path: "absent-alert",
        responseMode: "lastNode",
        options: {}
      },
      type: "n8n-nodes-base.webhook",
      typeVersion: 2,
      position: [240, 300],
      id: "node-webhook-trigger",
      name: "Attendance Absent Webhook"
    },
    {
      parameters: {
        jsCode: `// Process Absent Student Record and Format Message & Telugu Audio\nconst data = $input.first().json;\n\nconst formattedSms = \`[URGENT ATTENDANCE ALERT]\\\\nDear \${data.parentName || 'Parent'},\\\\nYour ward \${data.studentName} (\${data.rollNumber}) was marked ABSENT for \${data.periodName} (\${data.periodTiming}) in \${data.branch}-\${data.section}.\\\\nCollege Admin Office.\`;\n\nconst teluguSpeech = data.teluguScript || \`నమస్కారం అండి. మీ అబ్బాయి \${data.studentName} (\${data.rollNumber}) ఈరోజు కళాశాలకు హాజరుకాలేదు.\`;\n\nreturn [{\n  json: {\n    ...data,\n    formattedSms,\n    teluguSpeech,\n    callInitiatedAt: new Date().toISOString(),\n    status: 'PROCESSED'\n  }\n}];`
      },
      type: "n8n-nodes-base.code",
      typeVersion: 2,
      position: [460, 300],
      id: "node-process-data",
      name: "Format Alerts & Telugu Script"
    },
    {
      parameters: {
        url: "https://api.fast2sms.com/dev/bulkV2",
        sendHeaders: true,
        headerParameters: {
          parameters: [
            {
              name: "authorization",
              value: "YOUR_FAST2SMS_OR_SMS_GATEWAY_KEY"
            }
          ]
        },
        sendBody: true,
        bodyParameters: {
          parameters: [
            {
              name: "route",
              value: "q"
            },
            {
              name: "message",
              value: "={{ $json.formattedSms }}"
            },
            {
              name: "numbers",
              value: "={{ $json.parentPhone }}"
            }
          ]
        },
        options: {}
      },
      type: "n8n-nodes-base.httpRequest",
      typeVersion: 4.2,
      position: [700, 200],
      id: "node-send-sms",
      name: "Send Parent SMS"
    },
    {
      parameters: {
        url: "https://api.twilio.com/2010-04-01/Accounts/YOUR_ACCOUNT_SID/Calls.json",
        authentication: "predefinedCredentialType",
        nodeCredentialType: "twilioApi",
        sendBody: true,
        bodyParameters: {
          parameters: [
            {
              name: "To",
              value: "={{ $json.parentPhone.startsWith('+') ? $json.parentPhone : '+91' + $json.parentPhone }}"
            },
            {
              name: "From",
              value: "+1234567890"
            },
            {
              name: "Twiml",
              value: "=<Response><Say language='te-IN'>{{ $json.teluguSpeech }}</Say><Gather numDigits='1' timeout='10'><Say language='te-IN'>కారణం నమోదు చేయడానికి నంబర్ నొక్కండి</Say></Gather></Response>"
            }
          ]
        },
        options: {}
      },
      type: "n8n-nodes-base.httpRequest",
      typeVersion: 4.2,
      position: [700, 400],
      id: "node-trigger-voice-call",
      name: "Trigger Telugu AI Voice Call"
    },
    {
      parameters: {
        options: {},
        respondWith: "json",
        responseBody: "={\\n  \"success\": true,\\n  \"message\": \"Alert dispatched to Parent successfully!\",\\n  \"student\": \"{{ $json.studentName }}\",\\n  \"phone\": \"{{ $json.parentPhone }}\",\\n  \"timestamp\": \"{{ $json.callInitiatedAt }}\"\\n}"
      },
      type: "n8n-nodes-base.respondToWebhook",
      typeVersion: 1.1,
      position: [940, 300],
      id: "node-response",
      name: "Return Status to App"
    }
  ],
  connections: {
    "Attendance Absent Webhook": {
      main: [
        [
          {
            node: "Format Alerts & Telugu Script",
            type: "main",
            index: 0
          }
        ]
      ]
    },
    "Format Alerts & Telugu Script": {
      main: [
        [
          {
            node: "Send Parent SMS",
            type: "main",
            index: 0
          },
          {
            node: "Trigger Telugu AI Voice Call",
            type: "main",
            index: 0
          }
        ]
      ]
    },
    "Send Parent SMS": {
      main: [
        [
          {
            node: "Return Status to App",
            type: "main",
            index: 0
          }
        ]
      ]
    }
  },
  active: false,
  settings: {
    executionOrder: "v1"
  }
};
