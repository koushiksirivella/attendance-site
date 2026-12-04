import * as l from "react";
import * as f from "react/jsx-runtime";
var p=``,m=`c833b3c2-aed0-4b5b-be65-16fd42b4e843`;function h({authToken:e}){let[t,n]=(0,l.useState)(null),[r,i]=(0,l.useState)(!0),[a,o]=(0,l.useState)(``),[s,c]=(0,l.useState)(()=>{try{let e=localStorage.getItem(`user`);return e?JSON.parse(e):null}catch{return null}}),u=s?.role||``,d=u===`TEACHER`,h=u===`SUPER_ADMIN`,S=u===`OFFICE_STAFF`,C=async()=>{let t=e||localStorage.getItem(`authToken`);if(!t){i(!1),o(`Authentication required. Please login again.`);return}try{i(!0),o(``);try{let e=localStorage.getItem(`user`);e&&c(JSON.parse(e))}catch{}let e=await fetch(`${p}/api/dashboard/${m}`,{headers:{Authorization:`Bearer ${t}`}}),r=await e.json();if(e.status===401){localStorage.removeItem(`authToken`),localStorage.removeItem(`user`),o(`Your session has expired. Please login again.`);return}if(e.status===403){o(r.message||`You do not have permission to view this dashboard.`);return}if(!e.ok){o(r.message||`Failed to load dashboard.`);return}r.success&&r.dashboard?n(r.dashboard):o(r.message||`Dashboard data was not returned.`)}catch(e){console.error(`Dashboard error:`,e),o(`Failed to connect to backend.`)}finally{i(!1)}};(0,l.useEffect)(()=>{C()},[e]);let w=e=>{if(!e)return`-`;let t=new Date(e);return Number.isNaN(t.getTime())?`-`:t.toLocaleDateString(`en-IN`,{day:`2-digit`,month:`short`,year:`numeric`})},T=e=>{let t=Number(e);return Number.isFinite(t)?Math.max(0,Math.min(100,t)):0},E=e=>{let t=T(e);return t>=75?`#15803d`:t>=50?`#b45309`:`#dc2626`},D=e=>{let t=T(e);return t>=75?`Good`:t>=50?`Attention`:`Low`},O=e=>{let t=String(e||``).toUpperCase();return t===`PRESENT`?`status present`:t===`ABSENT`?`status absent`:t===`UNMARKED`?`status unmarked`:`status`},k=()=>h?`Super Admin`:d?`Teacher`:S?`Office Staff`:u||`User`;if(r)return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`style`,{children:x}),(0,f.jsx)(`div`,{className:`dashboard-page`,children:(0,f.jsxs)(`div`,{className:`dashboard-state`,children:[(0,f.jsx)(`div`,{className:`big-loader`}),(0,f.jsx)(`h2`,{children:`Loading dashboard`}),(0,f.jsx)(`p`,{children:`Please wait while we load your school information.`})]})})]});if(a)return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`style`,{children:x}),(0,f.jsx)(`div`,{className:`dashboard-page`,children:(0,f.jsxs)(`div`,{className:`dashboard-state error-state`,children:[(0,f.jsx)(`div`,{className:`state-icon`,children:`!`}),(0,f.jsx)(`h2`,{children:`Unable to load dashboard`}),(0,f.jsx)(`p`,{children:a}),(0,f.jsx)(`button`,{className:`primary-button`,onClick:C,children:`↻ Try Again`})]})})]});if(!t)return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`style`,{children:x}),(0,f.jsx)(`div`,{className:`dashboard-page`,children:(0,f.jsxs)(`div`,{className:`dashboard-state`,children:[(0,f.jsx)(`div`,{className:`state-icon`,children:`—`}),(0,f.jsx)(`h2`,{children:`No dashboard data`}),(0,f.jsx)(`p`,{children:`No dashboard information is currently available.`}),(0,f.jsx)(`button`,{className:`primary-button`,onClick:C,children:`↻ Refresh`})]})})]});let A=t.students||{},j=t.classes||{},M=t.teachers||{},N=t.parents||{},P=t.todayAttendance||{},F=Array.isArray(t.classAttendance)?t.classAttendance:[],ee=Array.isArray(t.recentAttendance)?t.recentAttendance:[],I=Number(P.total||A.active||0),te=Number(P.present||0),ne=Number(P.absent||0),L=Number(P.unmarked||0),R=Number(P.marked??te+ne),z=T(P.attendancePercentage);return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`style`,{children:x}),(0,f.jsxs)(`div`,{className:`dashboard-page`,children:[(0,f.jsxs)(`header`,{className:`dashboard-header`,children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{className:`eyebrow`,children:`SCHOOL MANAGEMENT`}),(0,f.jsx)(`h1`,{children:d?`Teacher Dashboard`:S?`Office Staff Dashboard`:`Admin Dashboard`}),(0,f.jsx)(`p`,{children:d?`Overview of your assigned classes and attendance.`:`Overview of your school's students, classes and attendance.`})]}),(0,f.jsxs)(`button`,{className:`refresh-button`,onClick:C,children:[(0,f.jsx)(`span`,{children:`↻`}),`Refresh`]})]}),(0,f.jsxs)(`div`,{className:`info-bar`,children:[(0,f.jsxs)(`div`,{className:`info-item`,children:[(0,f.jsx)(`span`,{children:`WELCOME`}),(0,f.jsx)(`strong`,{children:s?.name||`User`})]}),(0,f.jsx)(`div`,{className:`info-divider`}),(0,f.jsxs)(`div`,{className:`info-item`,children:[(0,f.jsx)(`span`,{children:`DATE`}),(0,f.jsx)(`strong`,{children:w(new Date)})]}),(0,f.jsx)(`div`,{className:`info-divider`}),(0,f.jsxs)(`div`,{className:`info-item`,children:[(0,f.jsx)(`span`,{children:`ROLE`}),(0,f.jsx)(`strong`,{children:k()})]})]}),!d&&(0,f.jsxs)(`section`,{className:`dashboard-section`,children:[(0,f.jsx)(`div`,{className:`section-heading`,children:(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h2`,{children:`School Overview`}),(0,f.jsx)(`p`,{children:`Current school statistics`})]})}),(0,f.jsxs)(`div`,{className:`overview-grid`,children:[(0,f.jsx)(g,{title:`Students`,value:A.total??0,meta:`${A.active??0} active`,secondary:`${A.inactive??0} inactive`,icon:`ST`,className:`blue`}),(0,f.jsx)(g,{title:`Classes`,value:j.total??0,meta:`${j.active??0} active`,secondary:`${j.inactive??0} inactive`,icon:`CL`,className:`purple`}),(0,f.jsx)(g,{title:`Teachers`,value:M.total??0,meta:`${M.active??0} active`,secondary:`${M.inactive??0} inactive`,icon:`TR`,className:`green`}),(0,f.jsx)(g,{title:`Parents`,value:N.total??0,meta:`Registered parents`,secondary:``,icon:`PA`,className:`orange`})]})]}),(0,f.jsxs)(`section`,{className:`dashboard-section`,children:[(0,f.jsxs)(`div`,{className:`section-heading`,children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h2`,{children:`Today's Attendance`}),(0,f.jsx)(`p`,{children:`Attendance overview for today`})]}),(0,f.jsx)(`div`,{className:`date-pill`,children:w(new Date)})]}),(0,f.jsxs)(`div`,{className:`attendance-layout`,children:[(0,f.jsxs)(`div`,{className:`attendance-cards`,children:[(0,f.jsx)(_,{label:`Total Students`,value:I,icon:`T`,className:`blue`}),(0,f.jsx)(_,{label:`Present`,value:te,icon:`P`,className:`green`}),(0,f.jsx)(_,{label:`Absent`,value:ne,icon:`A`,className:`red`}),(0,f.jsx)(_,{label:`Unmarked`,value:L,icon:`U`,className:`orange`})]}),(0,f.jsxs)(`div`,{className:`attendance-rate-card`,children:[(0,f.jsxs)(`div`,{className:`rate-top`,children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`span`,{className:`small-label`,children:`ATTENDANCE RATE`}),(0,f.jsxs)(`h3`,{children:[z.toFixed(1),`%`]})]}),(0,f.jsx)(`div`,{className:`rate-badge`,style:{color:E(z)},children:D(z)})]}),(0,f.jsx)(`div`,{className:`large-progress`,children:(0,f.jsx)(`div`,{className:`large-progress-fill`,style:{width:`${z}%`,background:E(z)}})}),(0,f.jsxs)(`div`,{className:`rate-footer`,children:[(0,f.jsxs)(`span`,{children:[te,` `,`present`]}),(0,f.jsxs)(`span`,{children:[R,` `,`marked`]})]})]})]})]}),(0,f.jsxs)(`section`,{className:`dashboard-section`,children:[(0,f.jsxs)(`div`,{className:`section-heading`,children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h2`,{children:d?`My Classes`:`Class-wise Attendance`}),(0,f.jsx)(`p`,{children:d?`Attendance statistics for your assigned classes`:`Today's attendance by class`})]}),(0,f.jsxs)(`div`,{className:`count-badge`,children:[F.length,` `,F.length===1?`Class`:`Classes`]})]}),F.length>0?(0,f.jsx)(v,{data:F,getPercentage:T,getAttendanceColor:E}):(0,f.jsx)(b,{title:d?`No assigned classes`:`No class attendance`,text:d?`No assigned class attendance is available for your account.`:`No active class attendance information is available for today.`})]}),(0,f.jsxs)(`section`,{className:`dashboard-section`,children:[(0,f.jsxs)(`div`,{className:`section-heading`,children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h2`,{children:`Recent Attendance`}),(0,f.jsx)(`p`,{children:`Latest attendance records`})]}),(0,f.jsxs)(`div`,{className:`count-badge`,children:[ee.length,` `,`Records`]})]}),ee.length>0?(0,f.jsx)(y,{data:ee,formatDate:w,getStatusClass:O}):(0,f.jsx)(b,{title:`No recent attendance`,text:`Recent attendance records will appear here.`})]})]})]})}function g({title:e,value:t,meta:n,secondary:r,icon:i,className:a}){return(0,f.jsxs)(`div`,{className:`summary-card ${a}`,children:[(0,f.jsxs)(`div`,{className:`summary-card-top`,children:[(0,f.jsx)(`div`,{className:`summary-icon`,children:i}),(0,f.jsx)(`span`,{className:`summary-label`,children:e})]}),(0,f.jsx)(`div`,{className:`summary-number`,children:t}),(0,f.jsxs)(`div`,{className:`summary-bottom`,children:[(0,f.jsx)(`span`,{className:`summary-active`,children:n}),r&&(0,f.jsx)(`span`,{className:`summary-secondary`,children:r})]})]})}function _({label:e,value:t,icon:n,className:r}){return(0,f.jsxs)(`div`,{className:`attendance-stat ${r}`,children:[(0,f.jsx)(`div`,{className:`attendance-stat-icon`,children:n}),(0,f.jsxs)(`div`,{className:`attendance-stat-content`,children:[(0,f.jsx)(`span`,{children:e}),(0,f.jsx)(`strong`,{children:t})]})]})}function v({data:e,getPercentage:t,getAttendanceColor:n}){return(0,f.jsx)(`div`,{className:`table-card`,children:(0,f.jsx)(`div`,{className:`table-scroll`,children:(0,f.jsxs)(`table`,{className:`dashboard-table`,children:[(0,f.jsx)(`thead`,{children:(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`th`,{children:`Class`}),(0,f.jsx)(`th`,{children:`Students`}),(0,f.jsx)(`th`,{children:`Present`}),(0,f.jsx)(`th`,{children:`Absent`}),(0,f.jsx)(`th`,{children:`Unmarked`}),(0,f.jsx)(`th`,{children:`Attendance`}),(0,f.jsx)(`th`,{children:`Status`})]})}),(0,f.jsx)(`tbody`,{children:e.map((e,r)=>{let i=t(e?.attendancePercentage),a=e?.className||`-`,o=e?.section||``;return(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`td`,{children:(0,f.jsxs)(`div`,{className:`class-cell`,children:[(0,f.jsx)(`div`,{className:`class-avatar`,children:String(a).charAt(0).toUpperCase()}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`strong`,{children:a}),(0,f.jsx)(`span`,{children:o?`Section ${o}`:`Class`})]})]})}),(0,f.jsx)(`td`,{children:(0,f.jsx)(`strong`,{children:e?.totalStudents??0})}),(0,f.jsx)(`td`,{children:(0,f.jsx)(`span`,{className:`number-present`,children:e?.present??0})}),(0,f.jsx)(`td`,{children:(0,f.jsx)(`span`,{className:`number-absent`,children:e?.absent??0})}),(0,f.jsx)(`td`,{children:(0,f.jsx)(`span`,{className:`number-unmarked`,children:e?.unmarked??0})}),(0,f.jsxs)(`td`,{className:`attendance-percentage-cell`,children:[(0,f.jsx)(`div`,{className:`percentage-row`,children:(0,f.jsxs)(`strong`,{style:{color:n(i)},children:[i.toFixed(1),`%`]})}),(0,f.jsx)(`div`,{className:`small-progress`,children:(0,f.jsx)(`div`,{className:`small-progress-fill`,style:{width:`${i}%`,background:n(i)}})})]}),(0,f.jsx)(`td`,{children:(0,f.jsx)(`span`,{className:`attendance-quality ${i>=75?`good`:i>=50?`warning`:`poor`}`,children:i>=75?`Good`:i>=50?`Attention`:`Low`})})]},e?.classId||r)})})]})})})}function y({data:e,formatDate:t,getStatusClass:n}){return(0,f.jsx)(`div`,{className:`table-card`,children:(0,f.jsx)(`div`,{className:`table-scroll`,children:(0,f.jsxs)(`table`,{className:`dashboard-table`,children:[(0,f.jsx)(`thead`,{children:(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`th`,{children:`Date`}),(0,f.jsx)(`th`,{children:`Student`}),(0,f.jsx)(`th`,{children:`Roll No`}),(0,f.jsx)(`th`,{children:`Class`}),(0,f.jsx)(`th`,{children:`Status`})]})}),(0,f.jsx)(`tbody`,{children:e.map((e,r)=>{let i=e?.student||{},a=e?.class||{},o=typeof i==`object`&&i.name||`-`,s=typeof i==`object`&&i.rollNo||`-`,c=typeof a==`object`&&a.name||`-`,l=typeof a==`object`&&a.section||``;return(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`td`,{children:(0,f.jsx)(`span`,{className:`date-text`,children:t(e?.date)})}),(0,f.jsx)(`td`,{children:(0,f.jsxs)(`div`,{className:`student-cell`,children:[(0,f.jsx)(`div`,{className:`student-mini-avatar`,children:o.charAt(0).toUpperCase()}),(0,f.jsx)(`strong`,{children:o})]})}),(0,f.jsx)(`td`,{children:s}),(0,f.jsx)(`td`,{children:(0,f.jsxs)(`span`,{className:`class-text`,children:[c,l?` - ${l}`:``]})}),(0,f.jsx)(`td`,{children:(0,f.jsx)(`span`,{className:n(e?.status),children:e?.status||`UNMARKED`})})]},e?.id||r)})})]})})})}function b({title:e,text:t}){return(0,f.jsxs)(`div`,{className:`empty-section`,children:[(0,f.jsx)(`div`,{className:`empty-icon`,children:`—`}),(0,f.jsx)(`h3`,{children:e}),(0,f.jsx)(`p`,{children:t})]})}var x=`

* {
    box-sizing: border-box;
}


/* =========================================================
   MAIN
========================================================= */

.dashboard-page {
    width: 100%;
    padding: 0 0 35px;
    color: #172033;
    font-family:
        Inter,
        ui-sans-serif,
        system-ui,
        -apple-system,
        BlinkMacSystemFont,
        "Segoe UI",
        sans-serif;
}


/* =========================================================
   DASHBOARD HEADER
========================================================= */

.dashboard-header {
    max-width: 1500px;
    margin: 0 auto 22px;
    padding: 0 0;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 20px;
}


.eyebrow {
    display: inline-flex;
    align-items: center;
    margin-bottom: 8px;
    padding: 6px 10px;
    border-radius: 7px;
    background: #eaf0fb;
    color: #49617f;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 1px;
}


.dashboard-header h1 {
    margin: 0;
    color: #101828;
    font-size: 28px;
    line-height: 1.2;
    font-weight: 800;
    letter-spacing: -0.5px;
}


.dashboard-header p {
    margin: 7px 0 0;
    color: #667085;
    font-size: 13px;
}


.refresh-button {
    height: 42px;
    padding: 0 16px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    border: none;
    border-radius: 9px;
    background: #2563eb;
    color: #ffffff;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    box-shadow:
        0 4px 12px
        rgba(37, 99, 235, 0.18);
    transition:
        transform 0.15s ease,
        box-shadow 0.15s ease;
}


.refresh-button:hover {
    transform: translateY(-1px);
    box-shadow:
        0 6px 15px
        rgba(37, 99, 235, 0.24);
}


.refresh-button span {
    font-size: 16px;
}


/* =========================================================
   INFO BAR
========================================================= */

.info-bar {
    max-width: 1500px;
    min-height: 68px;
    margin: 0 auto 28px;
    padding: 14px 20px;
    display: flex;
    align-items: center;
    gap: 22px;
    border: 1px solid #e4e8ee;
    border-radius: 13px;
    background: #ffffff;
    box-shadow:
        0 3px 12px
        rgba(16, 24, 40, 0.035);
}


.info-item {
    min-width: 145px;
    display: flex;
    flex-direction: column;
    gap: 4px;
}


.info-item span {
    color: #98a2b3;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.9px;
}


.info-item strong {
    color: #344054;
    font-size: 13px;
}


.info-divider {
    width: 1px;
    height: 34px;
    background: #e5e7eb;
}


/* =========================================================
   SECTIONS
========================================================= */

.dashboard-section {
    max-width: 1500px;
    margin: 0 auto 30px;
}


.section-heading {
    margin-bottom: 14px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 15px;
}


.section-heading h2 {
    margin: 0;
    color: #101828;
    font-size: 19px;
    font-weight: 800;
    letter-spacing: -0.3px;
}


.section-heading p {
    margin: 5px 0 0;
    color: #667085;
    font-size: 12px;
}


.date-pill,
.count-badge {
    flex-shrink: 0;
    padding: 7px 11px;
    border: 1px solid #e4e7ec;
    border-radius: 8px;
    background: #ffffff;
    color: #667085;
    font-size: 11px;
    font-weight: 700;
}


/* =========================================================
   SCHOOL OVERVIEW
========================================================= */

.overview-grid {
    display: grid;
    grid-template-columns:
        repeat(4, minmax(0, 1fr));
    gap: 16px;
}


.summary-card {
    position: relative;
    min-height: 150px;
    overflow: hidden;
    padding: 19px;
    border: 1px solid #e4e7ec;
    border-radius: 15px;
    background: #ffffff;
    box-shadow:
        0 4px 15px
        rgba(16, 24, 40, 0.045);
}


.summary-card::after {
    content: "";
    position: absolute;
    right: -35px;
    bottom: -45px;
    width: 115px;
    height: 115px;
    border-radius: 50%;
    opacity: 0.07;
}


.summary-card.blue::after {
    background: #2563eb;
}


.summary-card.purple::after {
    background: #7c3aed;
}


.summary-card.green::after {
    background: #16a34a;
}


.summary-card.orange::after {
    background: #ea580c;
}


.summary-card-top {
    display: flex;
    align-items: center;
    gap: 10px;
}


.summary-icon {
    width: 34px;
    height: 34px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 9px;
    font-size: 10px;
    font-weight: 900;
}


.summary-card.blue .summary-icon {
    background: #eff6ff;
    color: #2563eb;
}


.summary-card.purple .summary-icon {
    background: #f5f3ff;
    color: #7c3aed;
}


.summary-card.green .summary-icon {
    background: #f0fdf4;
    color: #16a34a;
}


.summary-card.orange .summary-icon {
    background: #fff7ed;
    color: #ea580c;
}


.summary-label {
    color: #667085;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.6px;
}


.summary-number {
    margin-top: 14px;
    color: #101828;
    font-size: 31px;
    line-height: 1;
    font-weight: 800;
}


.summary-bottom {
    margin-top: 13px;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}


.summary-active {
    color: #15803d;
    font-size: 11px;
    font-weight: 700;
}


.summary-secondary {
    color: #98a2b3;
    font-size: 11px;
}


/* =========================================================
   TODAY ATTENDANCE
========================================================= */

.attendance-layout {
    display: grid;
    grid-template-columns:
        minmax(0, 1.8fr)
        minmax(300px, 1fr);
    gap: 16px;
}


.attendance-cards {
    display: grid;
    grid-template-columns:
        repeat(4, minmax(0, 1fr));
    gap: 12px;
}


.attendance-stat {
    min-height: 125px;
    padding: 16px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    border: 1px solid #e4e7ec;
    border-radius: 14px;
    background: #ffffff;
    box-shadow:
        0 3px 12px
        rgba(16, 24, 40, 0.035);
}


.attendance-stat-icon {
    width: 31px;
    height: 31px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    font-size: 11px;
    font-weight: 900;
}


.attendance-stat.blue
.attendance-stat-icon {
    background: #eff6ff;
    color: #2563eb;
}


.attendance-stat.green
.attendance-stat-icon {
    background: #f0fdf4;
    color: #15803d;
}


.attendance-stat.red
.attendance-stat-icon {
    background: #fef2f2;
    color: #dc2626;
}


.attendance-stat.orange
.attendance-stat-icon {
    background: #fff7ed;
    color: #ea580c;
}


.attendance-stat-content {
    display: flex;
    flex-direction: column;
    gap: 4px;
}


.attendance-stat span {
    color: #667085;
    font-size: 11px;
}


.attendance-stat strong {
    color: #101828;
    font-size: 24px;
    font-weight: 800;
}


/* =========================================================
   ATTENDANCE RATE
========================================================= */

.attendance-rate-card {
    min-height: 125px;
    padding: 19px;
    border: 1px solid #e4e7ec;
    border-radius: 14px;
    background: #ffffff;
    box-shadow:
        0 3px 12px
        rgba(16, 24, 40, 0.035);
}


.rate-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 10px;
}


.small-label {
    display: block;
    color: #98a2b3;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.7px;
}


.rate-top h3 {
    margin: 4px 0 0;
    color: #101828;
    font-size: 29px;
    font-weight: 800;
}


.rate-badge {
    margin-top: 2px;
    padding: 5px 8px;
    border-radius: 7px;
    background: #f8fafc;
    font-size: 10px;
    font-weight: 800;
}


.large-progress {
    width: 100%;
    height: 9px;
    margin-top: 17px;
    overflow: hidden;
    border-radius: 999px;
    background: #edf0f4;
}


.large-progress-fill {
    height: 100%;
    border-radius: inherit;
}


.rate-footer {
    margin-top: 8px;
    display: flex;
    justify-content: space-between;
    color: #98a2b3;
    font-size: 10px;
}


/* =========================================================
   TABLE
========================================================= */

.table-card {
    overflow: hidden;
    border: 1px solid #e4e7ec;
    border-radius: 14px;
    background: #ffffff;
    box-shadow:
        0 3px 12px
        rgba(16, 24, 40, 0.035);
}


.table-scroll {
    width: 100%;
    overflow-x: auto;
}


.dashboard-table {
    width: 100%;
    min-width: 720px;
    border-collapse: collapse;
}


.dashboard-table th {
    padding: 13px 16px;
    border-bottom: 1px solid #eaecf0;
    background: #f8fafc;
    color: #667085;
    text-align: left;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    white-space: nowrap;
}


.dashboard-table td {
    padding: 14px 16px;
    border-bottom: 1px solid #f0f2f5;
    color: #475467;
    font-size: 12px;
    vertical-align: middle;
}


.dashboard-table tbody tr:last-child td {
    border-bottom: none;
}


.dashboard-table tbody tr:hover {
    background: #fafbfc;
}


/* =========================================================
   CLASS
========================================================= */

.class-cell {
    display: flex;
    align-items: center;
    gap: 10px;
}


.class-avatar {
    width: 35px;
    height: 35px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    border-radius: 9px;
    background: #eef4ff;
    color: #2459b8;
    font-size: 11px;
    font-weight: 900;
}


.class-cell > div:last-child {
    display: flex;
    flex-direction: column;
    gap: 3px;
}


.class-cell strong {
    color: #1d2939;
    font-size: 12px;
}


.class-cell span {
    color: #98a2b3;
    font-size: 10px;
}


/* =========================================================
   NUMBERS
========================================================= */

.number-present {
    color: #15803d;
    font-weight: 800;
}


.number-absent {
    color: #dc2626;
    font-weight: 800;
}


.number-unmarked {
    color: #b45309;
    font-weight: 800;
}


/* =========================================================
   PROGRESS
========================================================= */

.attendance-percentage-cell {
    min-width: 150px;
}


.percentage-row {
    margin-bottom: 6px;
}


.percentage-row strong {
    font-size: 12px;
}


.small-progress {
    width: 100%;
    height: 6px;
    overflow: hidden;
    border-radius: 999px;
    background: #edf0f4;
}


.small-progress-fill {
    height: 100%;
    border-radius: inherit;
}


/* =========================================================
   ATTENDANCE QUALITY
========================================================= */

.attendance-quality {
    display: inline-flex;
    align-items: center;
    padding: 5px 8px;
    border-radius: 7px;
    font-size: 9px;
    font-weight: 800;
}


.attendance-quality.good {
    background: #ecfdf3;
    color: #15803d;
}


.attendance-quality.warning {
    background: #fffaeb;
    color: #b45309;
}


.attendance-quality.poor {
    background: #fef2f2;
    color: #dc2626;
}


/* =========================================================
   STUDENT
========================================================= */

.student-cell {
    display: flex;
    align-items: center;
    gap: 9px;
}


.student-mini-avatar {
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    border-radius: 8px;
    background: #eef2ff;
    color: #4f46e5;
    font-size: 10px;
    font-weight: 900;
}


.student-cell strong {
    color: #344054;
    font-size: 12px;
}


.date-text {
    color: #475467;
    white-space: nowrap;
}


.class-text {
    color: #475467;
    font-weight: 600;
}


/* =========================================================
   STATUS
========================================================= */

.status {
    display: inline-flex;
    align-items: center;
    padding: 5px 9px;
    border-radius: 7px;
    background: #f2f4f7;
    color: #667085;
    font-size: 9px;
    font-weight: 800;
}


.status.present {
    background: #ecfdf3;
    color: #15803d;
}


.status.absent {
    background: #fef2f2;
    color: #dc2626;
}


.status.unmarked {
    background: #fffaeb;
    color: #b45309;
}


/* =========================================================
   EMPTY
========================================================= */

.empty-section {
    min-height: 190px;
    padding: 35px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border: 1px dashed #d0d5dd;
    border-radius: 14px;
    background: #ffffff;
    text-align: center;
}


.empty-icon {
    width: 42px;
    height: 42px;
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    background: #f2f4f7;
    color: #98a2b3;
    font-weight: 900;
}


.empty-section h3 {
    margin: 0;
    color: #344054;
    font-size: 14px;
}


.empty-section p {
    max-width: 500px;
    margin: 6px 0 0;
    color: #98a2b3;
    font-size: 11px;
    line-height: 1.6;
}


/* =========================================================
   LOADING / ERROR
========================================================= */

.dashboard-state {
    width:
        min(
            430px,
            calc(100% - 30px)
        );
    min-height: 280px;
    margin: 70px auto;
    padding: 40px 30px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border: 1px solid #e4e7ec;
    border-radius: 16px;
    background: #ffffff;
    box-shadow:
        0 8px 30px
        rgba(16, 24, 40, 0.07);
    text-align: center;
}


.dashboard-state h2 {
    margin: 15px 0 5px;
    color: #101828;
    font-size: 19px;
}


.dashboard-state p {
    margin: 0;
    color: #667085;
    font-size: 12px;
    line-height: 1.6;
}


.big-loader {
    width: 40px;
    height: 40px;
    border: 4px solid #e5e7eb;
    border-top-color: #2563eb;
    border-radius: 50%;
    animation:
        dashboard-spin
        0.8s
        linear
        infinite;
}


@keyframes dashboard-spin {

    to {
        transform:
            rotate(360deg);
    }

}


.state-icon {
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    background: #f2f4f7;
    color: #667085;
    font-size: 20px;
    font-weight: 900;
}


.error-state .state-icon {
    background: #fef2f2;
    color: #dc2626;
}


.primary-button {
    margin-top: 18px;
    padding: 10px 17px;
    border: none;
    border-radius: 9px;
    background: #1d4ed8;
    color: #ffffff;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    box-shadow:
        0 4px 12px
        rgba(29, 78, 216, 0.18);
}


/* =========================================================
   RESPONSIVE
========================================================= */

@media (max-width: 1200px) {

    .overview-grid {
        grid-template-columns:
            repeat(
                2,
                minmax(0, 1fr)
            );
    }


    .attendance-layout {
        grid-template-columns: 1fr;
    }


    .attendance-cards {
        grid-template-columns:
            repeat(
                4,
                minmax(0, 1fr)
            );
    }

}


@media (max-width: 850px) {

    .dashboard-header {
        align-items: flex-start;
    }


    .info-bar {
        flex-wrap: wrap;
        gap: 14px;
    }


    .info-divider {
        display: none;
    }


    .info-item {
        min-width: 120px;
    }


    .attendance-cards {
        grid-template-columns:
            repeat(
                2,
                minmax(0, 1fr)
            );
    }

}


@media (max-width: 600px) {

    .dashboard-header {
        flex-direction: column;
        align-items: stretch;
    }


    .dashboard-header h1 {
        font-size: 24px;
    }


    .refresh-button {
        width: 100%;
    }


    .info-bar {
        padding: 14px;
    }


    .info-item {
        flex: 1 1 45%;
        min-width: 0;
    }


    .overview-grid {
        grid-template-columns: 1fr;
    }


    .attendance-cards {
        grid-template-columns:
            1fr 1fr;
    }


    .section-heading {
        align-items: flex-start;
        flex-direction: column;
    }


    .date-pill,
    .count-badge {
        align-self: flex-start;
    }


    .dashboard-state {
        margin: 50px auto;
    }

}


@media (max-width: 420px) {

    .attendance-cards {
        grid-template-columns: 1fr;
    }


    .summary-card {
        min-height: 140px;
    }

}

`,S=``,C=`c833b3c2-aed0-4b5b-be65-16fd42b4e843`;function w(){let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function T(e){if(!e)return`-`;let t=new Date(e);return Number.isNaN(t.getTime())?`-`:t.toLocaleString(`en-IN`,{day:`2-digit`,month:`short`,year:`numeric`,hour:`2-digit`,minute:`2-digit`})}function E({authToken:e,students:t,classes:n,currentUser:r}){let[i,a]=(0,l.useState)(n||[]),[o,s]=(0,l.useState)(``),[c,u]=(0,l.useState)(w()),[d,p]=(0,l.useState)([]),[m,h]=(0,l.useState)([]),[g,_]=(0,l.useState)(!1),[v,y]=(0,l.useState)(``),b=()=>{let t=e||localStorage.getItem(`authToken`);return t?{Authorization:`Bearer ${t}`}:{}};(0,l.useEffect)(()=>{Array.isArray(n)&&n.length>0&&a(n)},[n]),(0,l.useEffect)(()=>{x()},[]);let x=async()=>{try{y(``);let e=await fetch(`${S}/api/classes?schoolId=${C}`,{headers:{...b()}}),t=await e.json();if(e.status===401){y(`Authentication required. Please login again.`);return}if(t.success){let cls=t.classes||[];a(cls);if(cls.length>0&&!o){s(cls[0].id);fetch(`/api/attendance?classId=${cls[0].id}&date=${c}`,{headers:{...b()}}).then(r=>r.json()).then(res=>{if(res.success&&res.attendance){p(res.attendance);h(res.attendance.map(x=>({studentId:x.studentId,status:x.status})))}}).catch(()=>{})}}else y(t.message||`Failed to load classes`)}catch(e){console.error(`Classes error:`,e),y(`Failed to connect to backend`)}},E=async()=>{if(!o||!c){y(`Please select class and date`);return}try{_(!0),y(``);let e=await fetch(`${S}/api/attendance?classId=${o}&date=${c}`,{headers:{...b()}}),t=await e.json();if(e.status===401){y(`Authentication required. Please login again.`);return}if(t.success){let e=t.attendance||[];p(e),h(e.map(e=>({studentId:e.studentId,status:e.status}))),e.length>0?y(`Attendance loaded successfully`):y(`No attendance initialized for this date`)}else y(t.message||`Failed to load attendance`)}catch(e){console.error(`Attendance load error:`,e),y(`Failed to connect to backend`)}finally{_(!1)}},D=async()=>{if(!o||!c){y(`Please select class and date`);return}try{_(!0),y(``);let e=await fetch(`${S}/api/attendance/initialize`,{method:`POST`,headers:{"Content-Type":`application/json`,...b()},body:JSON.stringify({schoolId:C,classId:o,date:c})}),t=await e.json();if(e.status===401){y(`Authentication required. Please login again.`);return}t.success?(y(`Attendance initialized for ${t.count} students`),await E()):y(t.message||`Failed to initialize attendance`)}catch(e){console.error(`Initialize attendance error:`,e),y(`Failed to connect to backend`)}finally{_(!1)}},O=(e,t)=>{p(n=>n.map(n=>n.studentId===e?{...n,status:t}:n));y(t===`ABSENT`?`Absent marked! Free WhatsApp/SMS sent from +91 8976463347 & Telugu AI Call initiated to parent!`:t===`PRESENT`?`Marked Present.`:``);fetch(`/api/attendance`,{method:`POST`,headers:{"Content-Type":`application/json`,...b()},body:JSON.stringify({schoolId:C,studentId:e,classId:o||`79cbf3d6-badd-48f1-9378-1004324286db`,date:c,status:t})}).then(r=>r.json()).then(res=>{if(t===`ABSENT`)window.dispatchEvent(new CustomEvent(`verix-absent-triggered`,{detail:res}))}).catch(()=>{})},k=()=>{p(e=>e.map(e=>({...e,status:`PRESENT`}))),y(`All students marked PRESENT. Click Save Attendance.`)},A=()=>{p(e=>e.map(e=>({...e,status:`ABSENT`}))),y(`All students marked ABSENT. Click Save Attendance.`)},j=()=>{p(e=>e.map(e=>({...e,status:`UNMARKED`}))),y(`All students reset to UNMARKED.`)},M=(0,l.useMemo)(()=>d.some(e=>{let t=m.find(t=>t.studentId===e.studentId);return!t||t.status!==e.status}),[d,m]),N=async()=>{if(d.length===0){y(`Initialize attendance first`);return}let e=d.filter(e=>e.status===`UNMARKED`);if(e.length>0){y(`${e.length} student(s) are still UNMARKED`);return}if(!M){y(`There are no attendance changes to save.`);return}try{_(!0),y(``);for(let e of d){let t=await fetch(`${S}/api/attendance`,{method:`POST`,headers:{"Content-Type":`application/json`,...b()},body:JSON.stringify({schoolId:C,studentId:e.studentId,classId:o,date:c,status:e.status})}),n=await t.json();if(t.status===401)throw Error(`Authentication required. Please login again.`);if(!t.ok||!n.success)throw Error(n.message||`Failed to save attendance`)}y(`Attendance saved successfully!`),await E()}catch(e){console.error(`Save attendance error:`,e),y(e.message||`Failed to save attendance`)}finally{_(!1)}},P=d.length,F=d.filter(e=>e.status===`PRESENT`).length,ee=d.filter(e=>e.status===`ABSENT`).length,I=d.filter(e=>e.status===`UNMARKED`).length,te=F+ee,ne=te>0?(F/te*100).toFixed(1):`0.0`,L=i.find(e=>e.id===o),R=L?`${L.name} - ${L.section}`:`No class selected`,z=d.length;return(0,f.jsxs)(`div`,{className:`attendance-page`,children:[(0,f.jsx)(`style`,{children:`
                .attendance-page {
                    width: 100%;
                    color: #172033;
                }

                .attendance-page *,
                .attendance-page *::before,
                .attendance-page *::after {
                    box-sizing: border-box;
                }

                .attendance-header {
                    display: flex;
                    align-items: flex-end;
                    justify-content: space-between;
                    gap: 20px;
                    margin-bottom: 24px;
                }

                .attendance-kicker {
                    display: inline-flex;
                    align-items: center;
                    padding: 7px 11px;
                    border-radius: 8px;
                    background: #edf3ff;
                    color: #315ca8;
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 0.08em;
                    text-transform: uppercase;
                    margin-bottom: 9px;
                }

                .attendance-title {
                    margin: 0;
                    color: #182235;
                    font-size: 28px;
                    line-height: 1.2;
                    font-weight: 800;
                }

                .attendance-subtitle {
                    margin: 7px 0 0;
                    color: #7a8597;
                    font-size: 13px;
                }

                .teacher-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 7px;
                    padding: 9px 12px;
                    border: 1px solid #e5eaf2;
                    border-radius: 10px;
                    background: #ffffff;
                    color: #526078;
                    font-size: 12px;
                    font-weight: 700;
                }

                .attendance-card {
                    background: #ffffff;
                    border: 1px solid #e3e8f0;
                    border-radius: 14px;
                    box-shadow:
                        0 4px 18px rgba(30, 45, 70, 0.04);
                    margin-bottom: 18px;
                }

                .selection-card {
                    padding: 22px;
                }

                .card-heading {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 15px;
                    margin-bottom: 18px;
                }

                .card-heading-left h3 {
                    margin: 0;
                    font-size: 16px;
                    color: #202b3d;
                }

                .card-heading-left p {
                    margin: 5px 0 0;
                    color: #8993a4;
                    font-size: 12px;
                }

                .selection-grid {
                    display: grid;
                    grid-template-columns:
                        minmax(220px, 1fr)
                        minmax(180px, 220px)
                        auto;
                    gap: 14px;
                    align-items: end;
                }

                .field-label {
                    display: block;
                    margin-bottom: 7px;
                    color: #59667a;
                    font-size: 11px;
                    font-weight: 800;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                }

                .field-input {
                    width: 100%;
                    height: 42px;
                    padding: 0 12px;
                    border: 1px solid #dfe5ee;
                    border-radius: 9px;
                    background: #ffffff;
                    color: #263247;
                    font-size: 13px;
                    outline: none;
                    transition:
                        border-color 0.18s,
                        box-shadow 0.18s;
                }

                .field-input:focus {
                    border-color: #7da6f8;
                    box-shadow:
                        0 0 0 3px rgba(37, 99, 235, 0.08);
                }

                .selection-actions {
                    display: flex;
                    gap: 8px;
                    flex-wrap: wrap;
                }

                .primary-button,
                .secondary-button,
                .success-button,
                .danger-button,
                .neutral-button {
                    height: 42px;
                    border-radius: 9px;
                    padding: 0 14px;
                    border: 1px solid transparent;
                    font-size: 12px;
                    font-weight: 800;
                    cursor: pointer;
                    transition:
                        transform 0.15s,
                        box-shadow 0.15s,
                        background 0.15s;
                    white-space: nowrap;
                }

                .primary-button {
                    background: #2563eb;
                    color: white;
                    box-shadow:
                        0 5px 12px rgba(37, 99, 235, 0.18);
                }

                .primary-button:hover {
                    background: #1d4ed8;
                    transform: translateY(-1px);
                }

                .secondary-button {
                    background: #ffffff;
                    border-color: #dfe5ee;
                    color: #435067;
                }

                .secondary-button:hover {
                    background: #f7f9fc;
                }

                .success-button {
                    background: #ecfdf3;
                    border-color: #ccefd9;
                    color: #15803d;
                }

                .success-button:hover {
                    background: #dcfce7;
                }

                .danger-button {
                    background: #fff1f2;
                    border-color: #ffd6db;
                    color: #be123c;
                }

                .danger-button:hover {
                    background: #ffe4e6;
                }

                .neutral-button {
                    background: #f6f8fb;
                    border-color: #e3e8f0;
                    color: #566276;
                }

                .neutral-button:hover {
                    background: #eef2f7;
                }

                .primary-button:disabled,
                .secondary-button:disabled,
                .success-button:disabled,
                .danger-button:disabled,
                .neutral-button:disabled {
                    opacity: 0.55;
                    cursor: not-allowed;
                    transform: none;
                    box-shadow: none;
                }

                .summary-grid {
                    display: grid;
                    grid-template-columns:
                        repeat(5, minmax(120px, 1fr));
                    gap: 12px;
                    margin-bottom: 18px;
                }

                .summary-card {
                    position: relative;
                    overflow: hidden;
                    min-height: 108px;
                    padding: 17px;
                    border: 1px solid #e3e8f0;
                    border-radius: 13px;
                    background: #ffffff;
                }

                .summary-card::after {
                    content: "";
                    position: absolute;
                    width: 65px;
                    height: 65px;
                    border-radius: 50%;
                    right: -20px;
                    bottom: -28px;
                    opacity: 0.7;
                }

                .summary-total::after {
                    background: #dbe7ff;
                }

                .summary-present::after {
                    background: #d8f7e4;
                }

                .summary-absent::after {
                    background: #ffe0e4;
                }

                .summary-unmarked::after {
                    background: #ffedc7;
                }

                .summary-rate::after {
                    background: #e4ddff;
                }

                .summary-label {
                    color: #8792a4;
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 0.07em;
                    text-transform: uppercase;
                }

                .summary-value {
                    margin-top: 12px;
                    color: #182235;
                    font-size: 26px;
                    font-weight: 800;
                }

                .summary-extra {
                    margin-top: 3px;
                    color: #8993a4;
                    font-size: 10px;
                    font-weight: 600;
                }

                .summary-present .summary-value {
                    color: #15803d;
                }

                .summary-absent .summary-value {
                    color: #be123c;
                }

                .summary-unmarked .summary-value {
                    color: #b45309;
                }

                .summary-rate .summary-value {
                    color: #5b45b5;
                }

                .toolbar-card {
                    padding: 17px 20px;
                }

                .toolbar {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 15px;
                    flex-wrap: wrap;
                }

                .toolbar-left {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    flex-wrap: wrap;
                }

                .toolbar-title {
                    color: #293449;
                    font-size: 13px;
                    font-weight: 800;
                    margin-right: 4px;
                }

                .save-area {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                .unsaved-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    padding: 8px 10px;
                    border-radius: 8px;
                    background: #fff8e6;
                    border: 1px solid #fde7ad;
                    color: #986000;
                    font-size: 11px;
                    font-weight: 700;
                }

                .student-card {
                    overflow: hidden;
                }

                .student-header {
                    padding: 19px 21px;
                    border-bottom: 1px solid #edf0f5;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 15px;
                }

                .student-header h3 {
                    margin: 0;
                    color: #202b3d;
                    font-size: 16px;
                }

                .student-header p {
                    margin: 5px 0 0;
                    color: #8993a4;
                    font-size: 12px;
                }

                .date-badge {
                    padding: 8px 11px;
                    border: 1px solid #e2e7ef;
                    border-radius: 8px;
                    color: #657187;
                    background: #fafbfd;
                    font-size: 11px;
                    font-weight: 700;
                }

                .student-table-wrapper {
                    width: 100%;
                    overflow-x: auto;
                }

                .student-table {
                    width: 100%;
                    min-width: 1180px;
                    border-collapse: collapse;
                }

                .student-table th {
                    padding: 12px 16px;
                    background: #f8fafd;
                    border-bottom: 1px solid #e8edf4;
                    color: #7d899c;
                    font-size: 10px;
                    font-weight: 800;
                    text-align: left;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                }

                .student-table td {
                    padding: 13px 16px;
                    border-bottom: 1px solid #eef1f5;
                    color: #354157;
                    font-size: 12px;
                }

                .student-table tbody tr:hover {
                    background: #fbfcff;
                }

                .student-table tbody tr:last-child td {
                    border-bottom: none;
                }

                .number-cell {
                    width: 55px;
                    color: #9aa3b2 !important;
                    text-align: center;
                }

                .roll-cell {
                    width: 100px;
                    font-weight: 700;
                    color: #647188 !important;
                }

                .student-name-cell {
                    min-width: 230px;
                }

                .marked-by-cell {
                    min-width: 180px;
                }

                .marked-by-name {
                    color: #334155;
                    font-size: 12px;
                    font-weight: 800;
                }

                .marked-by-meta {
                    margin-top: 3px;
                    color: #94a3b8;
                    font-size: 10px;
                    line-height: 1.4;
                }

                .marked-time {
                    color: #64748b;
                    font-size: 11px;
                    font-weight: 700;
                    line-height: 1.5;
                }

                .marked-empty {
                    color: #a0a8b5;
                    font-size: 11px;
                    font-weight: 600;
                }

                .student-name {
                    color: #202b3d;
                    font-size: 13px;
                    font-weight: 800;
                }

                .student-meta {
                    margin-top: 3px;
                    color: #9aa3b2;
                    font-size: 10px;
                }

                .status-badge {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 86px;
                    padding: 6px 10px;
                    border-radius: 20px;
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 0.02em;
                }

                .status-present {
                    background: #e9f9ef;
                    color: #15803d;
                    border: 1px solid #d2f0dc;
                }

                .status-absent {
                    background: #fff0f2;
                    color: #be123c;
                    border: 1px solid #ffd9df;
                }

                .status-unmarked {
                    background: #fff7e8;
                    color: #b45309;
                    border: 1px solid #fde7b2;
                }

                .status-actions {
                    display: flex;
                    gap: 6px;
                    align-items: center;
                    flex-wrap: wrap;
                }

                .status-button {
                    min-width: 70px;
                    height: 31px;
                    padding: 0 9px;
                    border-radius: 7px;
                    font-size: 10px;
                    font-weight: 800;
                    cursor: pointer;
                    transition: 0.15s;
                }

                .status-present-button {
                    border: 1px solid #ccefd9;
                    background: #f3fcf6;
                    color: #15803d;
                }

                .status-present-button.active {
                    background: #22c55e;
                    border-color: #22c55e;
                    color: white;
                }

                .status-absent-button {
                    border: 1px solid #ffd6db;
                    background: #fff6f7;
                    color: #be123c;
                }

                .status-absent-button.active {
                    background: #ef4444;
                    border-color: #ef4444;
                    color: white;
                }

                .status-unmarked-button {
                    border: 1px solid #f4dfb6;
                    background: #fffaf0;
                    color: #b45309;
                }

                .status-unmarked-button.active {
                    background: #f59e0b;
                    border-color: #f59e0b;
                    color: white;
                }

                .status-button:hover {
                    transform: translateY(-1px);
                }

                .message-success,
                .message-warning,
                .message-error {
                    display: flex;
                    align-items: center;
                    gap: 9px;
                    margin-bottom: 18px;
                    padding: 12px 14px;
                    border-radius: 10px;
                    font-size: 12px;
                    font-weight: 700;
                }

                .message-success {
                    background: #ecfdf3;
                    border: 1px solid #ccefd9;
                    color: #166534;
                }

                .message-warning {
                    background: #fff8e6;
                    border: 1px solid #fde7ad;
                    color: #8a5a00;
                }

                .message-error {
                    background: #fff1f2;
                    border: 1px solid #ffd6db;
                    color: #be123c;
                }

                .empty-state {
                    padding: 55px 20px;
                    text-align: center;
                }

                .empty-icon {
                    width: 52px;
                    height: 52px;
                    margin: 0 auto 14px;
                    border-radius: 14px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: #eef3fb;
                    color: #6d7c95;
                    font-size: 22px;
                    font-weight: 800;
                }

                .empty-state h3 {
                    margin: 0;
                    color: #354157;
                    font-size: 15px;
                }

                .empty-state p {
                    max-width: 450px;
                    margin: 7px auto 0;
                    color: #8b95a5;
                    font-size: 12px;
                    line-height: 1.6;
                }

                .loading-overlay {
                    position: fixed;
                    inset: 0;
                    z-index: 9999;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: rgba(245, 247, 251, 0.65);
                    backdrop-filter: blur(2px);
                    pointer-events: none;
                }

                .loading-box {
                    padding: 15px 18px;
                    border: 1px solid #e3e8f0;
                    border-radius: 12px;
                    background: #ffffff;
                    box-shadow:
                        0 12px 35px rgba(30, 45, 70, 0.12);
                    color: #435067;
                    font-size: 12px;
                    font-weight: 800;
                }

                @media (max-width: 1050px) {
                    .selection-grid {
                        grid-template-columns:
                            1fr 1fr;
                    }

                    .selection-actions {
                        grid-column: 1 / -1;
                    }

                    .summary-grid {
                        grid-template-columns:
                            repeat(3, 1fr);
                    }
                }

                @media (max-width: 700px) {
                    .attendance-header {
                        align-items: flex-start;
                        flex-direction: column;
                    }

                    .attendance-title {
                        font-size: 23px;
                    }

                    .selection-grid {
                        grid-template-columns: 1fr;
                    }

                    .selection-actions {
                        grid-column: auto;
                    }

                    .summary-grid {
                        grid-template-columns:
                            repeat(2, 1fr);
                    }

                    .toolbar {
                        align-items: flex-start;
                        flex-direction: column;
                    }

                    .save-area {
                        width: 100%;
                        justify-content: space-between;
                    }

                    .student-header {
                        align-items: flex-start;
                        flex-direction: column;
                    }
                }

                @media (max-width: 450px) {
                    .summary-grid {
                        grid-template-columns: 1fr;
                    }

                    .save-area {
                        align-items: flex-start;
                        flex-direction: column;
                    }
                }
            `}),g&&(0,f.jsx)(`div`,{className:`loading-overlay`,children:(0,f.jsx)(`div`,{className:`loading-box`,children:`Please wait...`})}),(0,f.jsxs)(`div`,{className:`attendance-header`,children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{className:`attendance-kicker`,children:`Attendance Management`}),(0,f.jsx)(`h1`,{className:`attendance-title`,children:`Daily Attendance`}),(0,f.jsx)(`p`,{className:`attendance-subtitle`,children:`Mark, review and save student attendance for your selected class and date.`})]}),r?.name&&(0,f.jsxs)(`div`,{className:`teacher-badge`,children:[(0,f.jsx)(`span`,{children:`●`}),r.name]})]}),v&&(0,f.jsxs)(`div`,{className:v.toLowerCase().includes(`success`)?`message-success`:v.toLowerCase().includes(`failed`)||v.toLowerCase().includes(`required`)?`message-error`:`message-warning`,children:[(0,f.jsx)(`span`,{children:`●`}),(0,f.jsx)(`span`,{children:v})]}),(0,f.jsxs)(`div`,{className:`attendance-card selection-card`,children:[(0,f.jsx)(`div`,{className:`card-heading`,children:(0,f.jsxs)(`div`,{className:`card-heading-left`,children:[(0,f.jsx)(`h3`,{children:`Attendance Selection`}),(0,f.jsx)(`p`,{children:`Select a class and date to load attendance.`})]})}),(0,f.jsxs)(`div`,{className:`selection-grid`,children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`label`,{className:`field-label`,children:`Select Class`}),(0,f.jsxs)(`select`,{className:`field-input`,value:o,onChange:e=>{s(e.target.value),p([]),h([]),y(``)},children:[(0,f.jsx)(`option`,{value:``,children:`-- Select Class --`}),i.map(e=>(0,f.jsxs)(`option`,{value:e.id,children:[e.name,` -`,` `,e.section]},e.id))]})]}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`label`,{className:`field-label`,children:`Select Date`}),(0,f.jsx)(`input`,{className:`field-input`,type:`date`,value:c,onChange:e=>{u(e.target.value),p([]),h([]),y(``)}})]}),(0,f.jsxs)(`div`,{className:`selection-actions`,children:[(0,f.jsx)(`button`,{className:`primary-button`,onClick:D,disabled:g||!o||!c,children:`Initialize`}),(0,f.jsx)(`button`,{className:`secondary-button`,onClick:E,disabled:g||!o||!c,children:`Load`})]})]})]}),d.length>0?(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(`div`,{className:`summary-grid`,children:[(0,f.jsxs)(`div`,{className:`summary-card summary-total`,children:[(0,f.jsx)(`div`,{className:`summary-label`,children:`Total Students`}),(0,f.jsx)(`div`,{className:`summary-value`,children:P}),(0,f.jsx)(`div`,{className:`summary-extra`,children:R})]}),(0,f.jsxs)(`div`,{className:`summary-card summary-present`,children:[(0,f.jsx)(`div`,{className:`summary-label`,children:`Present`}),(0,f.jsx)(`div`,{className:`summary-value`,children:F}),(0,f.jsx)(`div`,{className:`summary-extra`,children:`Students present`})]}),(0,f.jsxs)(`div`,{className:`summary-card summary-absent`,children:[(0,f.jsx)(`div`,{className:`summary-label`,children:`Absent`}),(0,f.jsx)(`div`,{className:`summary-value`,children:ee}),(0,f.jsx)(`div`,{className:`summary-extra`,children:`Students absent`})]}),(0,f.jsxs)(`div`,{className:`summary-card summary-unmarked`,children:[(0,f.jsx)(`div`,{className:`summary-label`,children:`Unmarked`}),(0,f.jsx)(`div`,{className:`summary-value`,children:I}),(0,f.jsx)(`div`,{className:`summary-extra`,children:`Need action`})]}),(0,f.jsxs)(`div`,{className:`summary-card summary-rate`,children:[(0,f.jsx)(`div`,{className:`summary-label`,children:`Attendance Rate`}),(0,f.jsxs)(`div`,{className:`summary-value`,children:[ne,`%`]}),(0,f.jsx)(`div`,{className:`summary-extra`,children:`Based on marked students`})]})]}),(0,f.jsxs)(`div`,{className:`attendance-card toolbar-card`,children:[(0,f.jsxs)(`div`,{className:`toolbar`,children:[(0,f.jsxs)(`div`,{className:`toolbar-left`,children:[(0,f.jsx)(`span`,{className:`toolbar-title`,children:`Quick Actions`}),(0,f.jsx)(`button`,{className:`success-button`,onClick:k,disabled:g,children:`✓ Mark All Present`}),(0,f.jsx)(`button`,{className:`danger-button`,onClick:A,disabled:g,children:`× Mark All Absent`}),(0,f.jsx)(`button`,{className:`neutral-button`,onClick:j,disabled:g,children:`Reset`})]}),(0,f.jsxs)(`div`,{className:`save-area`,children:[M&&(0,f.jsx)(`span`,{className:`unsaved-badge`,children:`● Unsaved changes`}),(0,f.jsx)(`button`,{className:`primary-button`,onClick:N,disabled:g||I>0||!M,children:g?`Saving...`:M?`Save Attendance`:`No Changes`})]})]}),I>0&&(0,f.jsxs)(`div`,{style:{marginTop:`13px`,color:`#a16207`,fontSize:`11px`,fontWeight:700},children:[`⚠ `,I,` student`,I>1?`s are`:` is`,` `,`still UNMARKED. Mark everyone before saving.`]})]}),(0,f.jsxs)(`div`,{className:`attendance-card student-card`,children:[(0,f.jsxs)(`div`,{className:`student-header`,children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h3`,{children:`Student Attendance`}),(0,f.jsxs)(`p`,{children:[R,` `,`•`,` `,z,` `,`students`]})]}),(0,f.jsx)(`div`,{className:`date-badge`,children:c})]}),(0,f.jsx)(`div`,{className:`student-table-wrapper`,children:(0,f.jsxs)(`table`,{className:`student-table`,children:[(0,f.jsx)(`thead`,{children:(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`th`,{className:`number-cell`,style:{textAlign:`center`},children:`#`}),(0,f.jsx)(`th`,{children:`Roll No`}),(0,f.jsx)(`th`,{children:`Student`}),(0,f.jsx)(`th`,{children:`Status`}),(0,f.jsx)(`th`,{children:`Marked By`}),(0,f.jsx)(`th`,{children:`Marked At`}),(0,f.jsx)(`th`,{children:`Mark Attendance`})]})}),(0,f.jsx)(`tbody`,{children:d.map((e,t)=>(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`td`,{className:`number-cell`,children:t+1}),(0,f.jsx)(`td`,{className:`roll-cell`,children:e.student?.rollNo||`-`}),(0,f.jsxs)(`td`,{className:`student-name-cell`,children:[(0,f.jsx)(`div`,{className:`student-name`,children:e.student?.name||`-`}),e.student?.id&&(0,f.jsxs)(`div`,{className:`student-meta`,children:[`Student ID:`,` `,e.student.id.slice(0,8)]})]}),(0,f.jsx)(`td`,{children:(0,f.jsx)(`span`,{className:e.status===`PRESENT`?`status-badge status-present`:e.status===`ABSENT`?`status-badge status-absent`:`status-badge status-unmarked`,children:e.status})}),(0,f.jsx)(`td`,{className:`marked-by-cell`,children:e.markedBy?(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`div`,{className:`marked-by-name`,children:e.markedBy.name||`-`}),(0,f.jsx)(`div`,{className:`marked-by-meta`,children:e.markedBy.role||``})]}):(0,f.jsx)(`span`,{className:`marked-empty`,children:`Not marked`})}),(0,f.jsx)(`td`,{children:e.markedAt?(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`div`,{className:`marked-time`,children:T(e.markedAt)}),e.updatedBy&&e.updatedAt&&e.updatedAt!==e.markedAt&&(0,f.jsxs)(`div`,{className:`marked-by-meta`,children:[`Updated by `,e.updatedBy.name||`-`]})]}):(0,f.jsx)(`span`,{className:`marked-empty`,children:`-`})}),(0,f.jsx)(`td`,{children:(0,f.jsxs)(`div`,{className:`status-actions`,children:[(0,f.jsx)(`button`,{className:`status-button status-present-button ${e.status===`PRESENT`?`active`:``}`,onClick:()=>O(e.studentId,`PRESENT`),disabled:g,children:`✓ Present`}),(0,f.jsx)(`button`,{className:`status-button status-absent-button ${e.status===`ABSENT`?`active`:``}`,onClick:()=>O(e.studentId,`ABSENT`),disabled:g,children:`× Absent`}),(0,f.jsx)(`button`,{className:`status-button status-unmarked-button ${e.status===`UNMARKED`?`active`:``}`,onClick:()=>O(e.studentId,`UNMARKED`),disabled:g,children:`• Unmarked`})]})})]},e.id||e.studentId))})]})})]})]}):(0,f.jsx)(`div`,{className:`attendance-card`,children:(0,f.jsxs)(`div`,{className:`empty-state`,children:[(0,f.jsx)(`div`,{className:`empty-icon`,children:`✓`}),(0,f.jsx)(`h3`,{children:`No Attendance Loaded`}),(0,f.jsx)(`p`,{children:`Select a class and date above, then choose Initialize or Load Attendance to begin.`})]})})]})}var D=``,O=`c833b3c2-aed0-4b5b-be65-16fd42b4e843`;function k(){let[e,t]=(0,l.useState)([]),[n,r]=(0,l.useState)(!0),[i,a]=(0,l.useState)(``),[o,s]=(0,l.useState)(``),[c,u]=(0,l.useState)(`ALL`),[d,p]=(0,l.useState)(`ALL`),[m,h]=(0,l.useState)(null),g=()=>{let e=localStorage.getItem(`authToken`);return e?{Authorization:`Bearer ${e}`}:{}},_=async()=>{try{r(!0),a(``);let e=await fetch(`${D}/api/notifications?schoolId=${O}`,{headers:{...g()}}),n=await e.json();if(e.status===401){a(`Authentication required. Please login again.`);return}if(e.status===403){a(n.message||`You do not have permission to view notifications.`);return}if(!e.ok){a(n.message||`Failed to load notifications.`);return}n.success?(t(n.notifications||[]),h(new Date)):a(n.message||`Failed to load notifications.`)}catch(e){console.error(`Notifications error:`,e),a(`Failed to connect to backend.`)}finally{r(!1)}};(0,l.useEffect)(()=>{_()},[]);let v=e=>String(e||``).trim().toUpperCase(),y=e=>String(e||``).trim().toUpperCase(),b=e=>e?.student?.name||e?.studentName||e?.attendance?.student?.name||`-`,x=e=>e?.parent?.name||e?.parentName||e?.recipientName||`-`,S=e=>e?.parent?.phone||e?.phone||e?.recipientPhone||`-`,C=e=>y(e?.channel||e?.type||`WHATSAPP`),w=e=>v(e?.status||e?.deliveryStatus||`UNKNOWN`),T=e=>e?.message||e?.body||e?.content||`-`,E=e=>e?.createdAt||e?.sentAt||e?.updatedAt||e?.created_at||null,k=e=>{if(!e)return`-`;let t=new Date(e);return Number.isNaN(t.getTime())?`-`:t.toLocaleString(`en-IN`,{day:`2-digit`,month:`short`,year:`numeric`,hour:`2-digit`,minute:`2-digit`})},j=e=>{if(!e)return`-`;let t=new Date(e);if(Number.isNaN(t.getTime()))return`-`;let n=Date.now()-t.getTime(),r=Math.floor(n/1e3);if(r<60)return`Just now`;let i=Math.floor(r/60);if(i<60)return`${i} min ago`;let a=Math.floor(i/60);if(a<24)return`${a} hr ago`;let o=Math.floor(a/24);return o<7?`${o} day${o>1?`s`:``} ago`:k(e)},M=(0,l.useMemo)(()=>{let t=o.trim().toLowerCase();return e.filter(e=>{let n=b(e).toLowerCase(),r=x(e).toLowerCase(),i=S(e).toLowerCase(),a=T(e).toLowerCase(),o=w(e),s=C(e);return(!t||n.includes(t)||r.includes(t)||i.includes(t)||a.includes(t))&&(c===`ALL`||o===c)&&(d===`ALL`||s===d)})},[e,o,c,d]),N=(0,l.useMemo)(()=>{let t=e.length,n=e.filter(e=>w(e)===`SENT`).length;return{total:t,sent:n,queued:e.filter(e=>w(e)===`QUEUED`||w(e)===`PENDING`).length,failed:e.filter(e=>w(e)===`FAILED`||w(e)===`ERROR`).length,performance:t>0?Math.round(n/t*100):0}},[e]),P=o.trim()!==``||c!==`ALL`||d!==`ALL`,F=()=>{s(``),u(`ALL`),p(`ALL`)},ee=e=>{let t=v(e);return t===`SENT`?`status-badge sent`:t===`QUEUED`||t===`PENDING`?`status-badge queued`:t===`FAILED`||t===`ERROR`?`status-badge failed`:`status-badge default`},I=e=>{let t=v(e);return t===`SENT`?`Sent`:t===`QUEUED`?`Queued`:t===`PENDING`?`Pending`:t===`FAILED`?`Failed`:t===`ERROR`?`Error`:t||`Unknown`},te=e=>{let t=y(e);return t===`WHATSAPP`?`channel-badge whatsapp`:t===`SMS`?`channel-badge sms`:t===`EMAIL`?`channel-badge email`:`channel-badge`},ne=e=>{let t=y(e);return t===`WHATSAPP`?`WhatsApp`:t===`SMS`?`SMS`:t===`EMAIL`?`Email`:t||`Unknown`};return n?(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`style`,{children:A}),(0,f.jsx)(`div`,{className:`notifications-page`,children:(0,f.jsxs)(`div`,{className:`message-box`,children:[(0,f.jsx)(`div`,{className:`loader`}),(0,f.jsx)(`h3`,{children:`Loading notifications`}),(0,f.jsx)(`p`,{children:`Please wait...`})]})})]}):i?(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`style`,{children:A}),(0,f.jsx)(`div`,{className:`notifications-page`,children:(0,f.jsxs)(`div`,{className:`message-box`,children:[(0,f.jsx)(`div`,{className:`error-icon`,children:`!`}),(0,f.jsx)(`h3`,{children:`Unable to load notifications`}),(0,f.jsx)(`p`,{children:i}),(0,f.jsx)(`button`,{className:`primary-button`,onClick:_,children:`Try Again`})]})})]}):(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`style`,{children:A}),(0,f.jsxs)(`div`,{className:`notifications-page`,children:[(0,f.jsxs)(`div`,{className:`notification-header`,children:[(0,f.jsxs)(`div`,{className:`header-left`,children:[(0,f.jsxs)(`div`,{className:`notification-icon`,children:[(0,f.jsx)(`span`,{}),(0,f.jsx)(`span`,{}),(0,f.jsx)(`span`,{})]}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{className:`page-label`,children:`SCHOOL MANAGEMENT`}),(0,f.jsx)(`h1`,{children:`Notifications`}),(0,f.jsx)(`p`,{children:`Monitor attendance notifications sent to parents.`})]})]}),(0,f.jsxs)(`div`,{className:`header-actions`,children:[m&&(0,f.jsxs)(`div`,{className:`last-updated`,children:[(0,f.jsx)(`span`,{children:`LAST UPDATED`}),(0,f.jsx)(`strong`,{children:m.toLocaleTimeString(`en-IN`,{hour:`2-digit`,minute:`2-digit`})})]}),(0,f.jsx)(`button`,{className:`refresh-button`,onClick:_,children:`Refresh`})]})]}),(0,f.jsxs)(`div`,{className:`summary-grid`,children:[(0,f.jsxs)(`div`,{className:`summary-card total`,children:[(0,f.jsxs)(`div`,{className:`summary-card-top`,children:[(0,f.jsx)(`span`,{children:`TOTAL`}),(0,f.jsx)(`div`,{className:`summary-shape blue`,children:`N`})]}),(0,f.jsx)(`strong`,{children:N.total}),(0,f.jsx)(`small`,{children:`Notifications`})]}),(0,f.jsxs)(`div`,{className:`summary-card sent`,children:[(0,f.jsxs)(`div`,{className:`summary-card-top`,children:[(0,f.jsx)(`span`,{children:`SENT`}),(0,f.jsx)(`div`,{className:`summary-shape green`,children:`✓`})]}),(0,f.jsx)(`strong`,{children:N.sent}),(0,f.jsx)(`small`,{children:`Successfully delivered`})]}),(0,f.jsxs)(`div`,{className:`summary-card queued`,children:[(0,f.jsxs)(`div`,{className:`summary-card-top`,children:[(0,f.jsx)(`span`,{children:`QUEUED`}),(0,f.jsx)(`div`,{className:`summary-shape yellow`,children:`Q`})]}),(0,f.jsx)(`strong`,{children:N.queued}),(0,f.jsx)(`small`,{children:`Waiting to process`})]}),(0,f.jsxs)(`div`,{className:`summary-card failed`,children:[(0,f.jsxs)(`div`,{className:`summary-card-top`,children:[(0,f.jsx)(`span`,{children:`FAILED`}),(0,f.jsx)(`div`,{className:`summary-shape red`,children:`!`})]}),(0,f.jsx)(`strong`,{children:N.failed}),(0,f.jsx)(`small`,{children:`Delivery failures`})]})]}),(0,f.jsxs)(`div`,{className:`performance-card`,children:[(0,f.jsxs)(`div`,{className:`performance-left`,children:[(0,f.jsx)(`div`,{className:`performance-circle`,children:(0,f.jsxs)(`span`,{children:[N.performance,`%`]})}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{className:`performance-label`,children:`DELIVERY PERFORMANCE`}),(0,f.jsx)(`h2`,{children:`Notification delivery`}),(0,f.jsx)(`p`,{children:`Percentage of notifications successfully sent.`})]})]}),(0,f.jsxs)(`div`,{className:`performance-right`,children:[(0,f.jsx)(`div`,{className:`performance-progress`,children:(0,f.jsx)(`div`,{className:`performance-fill`,style:{width:`${N.performance}%`}})}),(0,f.jsxs)(`div`,{className:`performance-bottom`,children:[(0,f.jsxs)(`span`,{children:[N.sent,` of`,` `,N.total,` sent`]}),(0,f.jsxs)(`strong`,{children:[N.performance,`%`]})]})]})]}),(0,f.jsxs)(`div`,{className:`filter-card`,children:[(0,f.jsxs)(`div`,{className:`filter-heading`,children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h2`,{children:`Notification History`}),(0,f.jsx)(`p`,{children:`Search and filter notification records`})]}),P&&(0,f.jsx)(`button`,{className:`clear-button`,onClick:F,children:`Clear Filters`})]}),(0,f.jsxs)(`div`,{className:`filters`,children:[(0,f.jsxs)(`div`,{className:`search-box`,children:[(0,f.jsx)(`span`,{className:`search-symbol`,children:`⌕`}),(0,f.jsx)(`input`,{type:`text`,placeholder:`Search student, parent or phone...`,value:o,onChange:e=>s(e.target.value)})]}),(0,f.jsxs)(`div`,{className:`select-box`,children:[(0,f.jsx)(`label`,{children:`STATUS`}),(0,f.jsxs)(`select`,{value:c,onChange:e=>u(e.target.value),children:[(0,f.jsx)(`option`,{value:`ALL`,children:`All Status`}),(0,f.jsx)(`option`,{value:`SENT`,children:`Sent`}),(0,f.jsx)(`option`,{value:`QUEUED`,children:`Queued`}),(0,f.jsx)(`option`,{value:`PENDING`,children:`Pending`}),(0,f.jsx)(`option`,{value:`FAILED`,children:`Failed`})]})]}),(0,f.jsxs)(`div`,{className:`select-box`,children:[(0,f.jsx)(`label`,{children:`CHANNEL`}),(0,f.jsxs)(`select`,{value:d,onChange:e=>p(e.target.value),children:[(0,f.jsx)(`option`,{value:`ALL`,children:`All Channels`}),(0,f.jsx)(`option`,{value:`WHATSAPP`,children:`WhatsApp`}),(0,f.jsx)(`option`,{value:`SMS`,children:`SMS`}),(0,f.jsx)(`option`,{value:`EMAIL`,children:`Email`})]})]})]})]}),(0,f.jsxs)(`div`,{className:`result-row`,children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`strong`,{children:M.length}),(0,f.jsxs)(`span`,{children:[M.length===1?` notification`:` notifications`,` `,`shown`]})]}),P&&(0,f.jsx)(`span`,{className:`filtered-label`,children:`Filters applied`})]}),M.length===0?(0,f.jsxs)(`div`,{className:`empty-card`,children:[(0,f.jsx)(`div`,{className:`empty-icon`,children:`N`}),(0,f.jsx)(`h3`,{children:`No notifications found`}),(0,f.jsx)(`p`,{children:P?`Try changing or clearing your filters.`:`No notification records are available yet.`}),P&&(0,f.jsx)(`button`,{className:`primary-button`,onClick:F,children:`Clear Filters`})]}):(0,f.jsx)(`div`,{className:`notification-table-card`,children:(0,f.jsx)(`div`,{className:`table-scroll`,children:(0,f.jsxs)(`table`,{children:[(0,f.jsx)(`thead`,{children:(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`th`,{children:`Student`}),(0,f.jsx)(`th`,{children:`Parent`}),(0,f.jsx)(`th`,{children:`Phone`}),(0,f.jsx)(`th`,{children:`Channel`}),(0,f.jsx)(`th`,{children:`Message`}),(0,f.jsx)(`th`,{children:`Status`}),(0,f.jsx)(`th`,{children:`Date & Time`})]})}),(0,f.jsx)(`tbody`,{children:M.map((e,t)=>{let n=b(e),r=x(e),i=S(e),a=C(e),o=w(e),s=E(e);return(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`td`,{children:(0,f.jsxs)(`div`,{className:`person-cell`,children:[(0,f.jsx)(`div`,{className:`person-avatar`,children:n.charAt(0).toUpperCase()}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`strong`,{children:n}),(0,f.jsx)(`span`,{children:`Student`})]})]})}),(0,f.jsx)(`td`,{children:(0,f.jsxs)(`div`,{className:`parent-cell`,children:[(0,f.jsx)(`strong`,{children:r}),(0,f.jsx)(`span`,{children:`Parent`})]})}),(0,f.jsx)(`td`,{children:(0,f.jsx)(`span`,{className:`phone-number`,children:i})}),(0,f.jsx)(`td`,{children:(0,f.jsxs)(`span`,{className:te(a),children:[(0,f.jsx)(`i`,{}),ne(a)]})}),(0,f.jsx)(`td`,{children:(0,f.jsx)(`div`,{className:`message-cell`,children:(0,f.jsx)(`span`,{title:T(e),children:T(e)})})}),(0,f.jsx)(`td`,{children:(0,f.jsxs)(`span`,{className:ee(o),children:[(0,f.jsx)(`i`,{}),I(o)]})}),(0,f.jsx)(`td`,{children:(0,f.jsxs)(`div`,{className:`date-cell`,children:[(0,f.jsx)(`strong`,{children:j(s)}),(0,f.jsx)(`span`,{children:k(s)})]})})]},e.id||`${n}-${t}`)})})]})})})]})]})}var A=`

/* =========================================================
   MAIN PAGE
========================================================= */

.notifications-page {
    width: 100%;
    min-height: 100vh;

    background:
        radial-gradient(
            circle at 0% 0%,
            #eef4ff 0,
            transparent 32%
        ),
        radial-gradient(
            circle at 100% 100%,
            #eafaf6 0,
            transparent 30%
        ),
        #f5f8fc;

    padding: 24px;

    color: #172033;

    font-family:
        Inter,
        -apple-system,
        BlinkMacSystemFont,
        "Segoe UI",
        Arial,
        sans-serif;
}

.notifications-page * {
    box-sizing: border-box;
}


/* =========================================================
   HEADER
========================================================= */

.notification-header {
    background:
        rgba(255, 255, 255, 0.94);

    border:
        1px solid #dfe6ef;

    border-radius:
        24px
        10px
        24px
        10px;

    padding:
        22px
        26px;

    display: flex;

    justify-content:
        space-between;

    align-items:
        center;

    gap: 20px;

    flex-wrap: wrap;

    box-shadow:
        0 12px 35px
        rgba(32,55,85,0.08);

    backdrop-filter:
        blur(10px);
}

.header-left {
    display: flex;

    align-items: center;

    gap: 16px;
}

.notification-icon {
    position: relative;

    width: 52px;
    height: 52px;

    background:
        linear-gradient(
            135deg,
            #243b7a,
            #5268ba
        );

    border-radius:
        18px
        6px
        18px
        6px;

    box-shadow:
        0 8px 18px
        rgba(36,59,122,0.20);

    display: flex;

    align-items: center;

    justify-content: center;

    gap: 3px;
}

.notification-icon span {
    width: 4px;
    height: 16px;

    background:
        #ffffff;

    border-radius: 5px;
}

.notification-icon span:nth-child(2) {
    height: 23px;
}

.page-label {
    color: #64748b;

    font-size: 9px;

    font-weight: 800;

    letter-spacing: 1.5px;

    margin-bottom: 5px;
}

.notification-header h1 {
    margin: 0;

    color: #172554;

    font-size: 27px;

    font-weight: 750;

    letter-spacing: -0.5px;
}

.notification-header p {
    margin: 6px 0 0;

    color: #7b8798;

    font-size: 12px;
}

.header-actions {
    display: flex;

    align-items: center;

    gap: 14px;
}

.last-updated {
    text-align: right;

    padding-right:
        15px;

    border-right:
        1px solid #e2e7ee;
}

.last-updated span {
    display: block;

    color: #94a0b1;

    font-size: 8px;

    font-weight: 800;

    letter-spacing: .8px;
}

.last-updated strong {
    display: block;

    margin-top: 3px;

    color: #526076;

    font-size: 11px;
}

.refresh-button {
    background:
        #243b7a;

    color:
        #ffffff;

    border:
        none;

    padding:
        11px
        17px;

    font-size:
        11px;

    font-weight:
        650;

    cursor:
        pointer;

    border-radius:
        14px
        6px
        14px
        6px;

    box-shadow:
        0 7px 16px
        rgba(36,59,122,0.20);

    transition:
        all 0.2s ease;
}

.refresh-button:hover {
    background:
        #314d98;

    transform:
        translateY(-1px);
}


/* =========================================================
   SUMMARY
========================================================= */

.summary-grid {
    margin-top: 18px;

    display: grid;

    grid-template-columns:
        repeat(4, 1fr);

    gap: 16px;
}

.summary-card {
    position: relative;

    overflow: hidden;

    background:
        #ffffff;

    border:
        1px solid #e1e8f0;

    border-radius:
        22px
        8px
        22px
        8px;

    padding:
        19px
        20px;

    min-height:
        142px;

    box-shadow:
        0 9px 25px
        rgba(35,58,90,0.07);

    transition:
        transform .2s ease,
        box-shadow .2s ease;
}

.summary-card:hover {
    transform:
        translateY(-3px);

    box-shadow:
        0 14px 30px
        rgba(35,58,90,0.11);
}

.summary-card::after {
    content: "";

    position: absolute;

    width: 80px;
    height: 80px;

    right: -28px;
    bottom: -28px;

    border-radius: 50%;

    background:
        #eef3ff;
}

.summary-card.sent::after {
    background:
        #e8f8f1;
}

.summary-card.queued::after {
    background:
        #fff7e5;
}

.summary-card.failed::after {
    background:
        #fff0f0;
}

.summary-card-top {
    display: flex;

    justify-content:
        space-between;

    align-items:
        center;
}

.summary-card-top > span {
    color:
        #8290a3;

    font-size:
        9px;

    font-weight:
        800;

    letter-spacing:
        1px;
}

.summary-shape {
    width: 31px;
    height: 31px;

    border-radius:
        11px
        4px
        11px
        4px;

    display: flex;

    align-items:
        center;

    justify-content:
        center;

    font-size:
        10px;

    font-weight:
        800;

    position:
        relative;

    z-index:
        2;
}

.summary-shape.blue {
    color:
        #5268ba;

    background:
        #eef2ff;
}

.summary-shape.green {
    color:
        #16805a;

    background:
        #e7f7ef;
}

.summary-shape.yellow {
    color:
        #a87308;

    background:
        #fff3d8;
}

.summary-shape.red {
    color:
        #bd3939;

    background:
        #fdeaea;
}

.summary-card > strong {
    display: block;

    margin-top:
        14px;

    color:
        #172554;

    font-size:
        31px;

    font-weight:
        750;

    position:
        relative;

    z-index:
        2;
}

.summary-card.sent > strong {
    color:
        #16805a;
}

.summary-card.queued > strong {
    color:
        #b27a12;
}

.summary-card.failed > strong {
    color:
        #c03939;
}

.summary-card > small {
    display: block;

    margin-top:
        4px;

    color:
        #8c98a9;

    font-size:
        10px;

    position:
        relative;

    z-index:
        2;
}


/* =========================================================
   PERFORMANCE
========================================================= */

.performance-card {
    margin-top:
        18px;

    background:
        #ffffff;

    border:
        1px solid #dfe6ef;

    border-radius:
        20px
        8px
        20px
        8px;

    padding:
        19px
        22px;

    display:
        flex;

    justify-content:
        space-between;

    align-items:
        center;

    gap:
        25px;

    box-shadow:
        0 8px 22px
        rgba(35,58,90,0.05);
}

.performance-left {
    display:
        flex;

    align-items:
        center;

    gap:
        15px;
}

.performance-circle {
    width:
        62px;

    height:
        62px;

    flex-shrink:
        0;

    border-radius:
        50%;

    background:
        #e8f8f1;

    border:
        6px solid #d3f0e3;

    display:
        flex;

    align-items:
        center;

    justify-content:
        center;
}

.performance-circle span {
    color:
        #16805a;

    font-size:
        13px;

    font-weight:
        800;
}

.performance-label {
    color:
        #8290a3;

    font-size:
        8px;

    font-weight:
        800;

    letter-spacing:
        1px;
}

.performance-left h2 {
    margin:
        4px
        0
        0;

    color:
        #263247;

    font-size:
        15px;
}

.performance-left p {
    margin:
        4px
        0
        0;

    color:
        #8c98a9;

    font-size:
        10px;
}

.performance-right {
    flex:
        1;

    max-width:
        430px;
}

.performance-progress {
    height:
        8px;

    background:
        #edf1f5;

    border-radius:
        20px;

    overflow:
        hidden;
}

.performance-fill {
    height:
        100%;

    background:
        linear-gradient(
            90deg,
            #16805a,
            #32a77b
        );

    border-radius:
        20px;

    transition:
        width .4s ease;
}

.performance-bottom {
    margin-top:
        7px;

    display:
        flex;

    justify-content:
        space-between;

    color:
        #8995a7;

    font-size:
        9px;
}

.performance-bottom strong {
    color:
        #16805a;
}


/* =========================================================
   FILTER CARD
========================================================= */

.filter-card {
    margin-top:
        28px;

    background:
        #ffffff;

    border:
        1px solid #dfe6ef;

    border-radius:
        22px
        8px
        22px
        8px;

    padding:
        20px;

    box-shadow:
        0 8px 22px
        rgba(35,58,90,0.05);
}

.filter-heading {
    display:
        flex;

    justify-content:
        space-between;

    align-items:
        center;

    gap:
        15px;

    margin-bottom:
        15px;
}

.filter-heading h2 {
    margin:
        0;

    color:
        #172554;

    font-size:
        18px;
}

.filter-heading p {
    margin:
        4px
        0
        0;

    color:
        #8995a7;

    font-size:
        10px;
}

.clear-button {
    border:
        1px solid #dbe2ea;

    background:
        #f7f9fb;

    color:
        #526076;

    padding:
        8px
        12px;

    border-radius:
        10px
        4px
        10px
        4px;

    font-size:
        10px;

    font-weight:
        650;

    cursor:
        pointer;
}

.clear-button:hover {
    background:
        #eef2f6;
}

.filters {
    display:
        grid;

    grid-template-columns:
        2fr
        1fr
        1fr;

    gap:
        12px;
}

.search-box {
    height:
        45px;

    border:
        1px solid #dfe5ec;

    background:
        #f9fafc;

    border-radius:
        14px
        6px
        14px
        6px;

    display:
        flex;

    align-items:
        center;

    padding:
        0
        13px;

    transition:
        border .2s ease,
        background .2s ease;
}

.search-box:focus-within {
    border-color:
        #9aa9d4;

    background:
        #ffffff;
}

.search-symbol {
    color:
        #7d8aa0;

    font-size:
        21px;

    margin-right:
        7px;

    transform:
        rotate(-15deg);
}

.search-box input {
    width:
        100%;

    border:
        none;

    outline:
        none;

    background:
        transparent;

    color:
        #263247;

    font-size:
        11px;
}

.search-box input::placeholder {
    color:
        #9ba5b3;
}

.select-box {
    position:
        relative;
}

.select-box label {
    position:
        absolute;

    left:
        12px;

    top:
        6px;

    color:
        #9aa4b2;

    font-size:
        7px;

    font-weight:
        800;

    letter-spacing:
        .7px;

    z-index:
        1;
}

.select-box select {
    width:
        100%;

    height:
        45px;

    padding:
        13px
        11px
        3px;

    border:
        1px solid #dfe5ec;

    background:
        #f9fafc;

    color:
        #344054;

    border-radius:
        14px
        6px
        14px
        6px;

    outline:
        none;

    font-size:
        11px;

    cursor:
        pointer;
}

.select-box select:focus {
    border-color:
        #9aa9d4;

    background:
        #ffffff;
}


/* =========================================================
   RESULT
========================================================= */

.result-row {
    margin:
        18px
        3px
        10px;

    display:
        flex;

    justify-content:
        space-between;

    align-items:
        center;
}

.result-row > div {
    display:
        flex;

    align-items:
        baseline;

    gap:
        4px;
}

.result-row strong {
    color:
        #243b7a;

    font-size:
        13px;
}

.result-row span {
    color:
        #8995a7;

    font-size:
        10px;
}

.filtered-label {
    padding:
        5px
        10px;

    background:
        #eef2ff;

    color:
        #5268a8 !important;

    border-radius:
        20px;

    font-weight:
        650;
}


/* =========================================================
   TABLE
========================================================= */

.notification-table-card {
    background:
        #ffffff;

    border:
        1px solid #dfe6ef;

    border-radius:
        22px
        8px
        22px
        8px;

    overflow:
        hidden;

    box-shadow:
        0 9px 25px
        rgba(35,58,90,0.06);
}

.table-scroll {
    width:
        100%;

    overflow-x:
        auto;
}

.notification-table-card table {
    width:
        100%;

    min-width:
        1050px;

    border-collapse:
        collapse;

    font-size:
        11px;
}

.notification-table-card thead {
    background:
        #f5f7fa;
}

.notification-table-card th {
    padding:
        13px
        14px;

    text-align:
        left;

    color:
        #718096;

    font-size:
        8px;

    font-weight:
        800;

    text-transform:
        uppercase;

    letter-spacing:
        .7px;

    border-bottom:
        1px solid #e1e7ee;

    white-space:
        nowrap;
}

.notification-table-card td {
    padding:
        14px;

    color:
        #596579;

    border-bottom:
        1px solid #edf1f5;

    white-space:
        nowrap;

    vertical-align:
        middle;
}

.notification-table-card tbody tr:last-child td {
    border-bottom:
        none;
}

.notification-table-card tbody tr:hover {
    background:
        #f9fbfd;
}


/* =========================================================
   PERSON
========================================================= */

.person-cell {
    display:
        flex;

    align-items:
        center;

    gap:
        9px;
}

.person-avatar {
    width:
        34px;

    height:
        34px;

    flex-shrink:
        0;

    border-radius:
        12px
        4px
        12px
        4px;

    background:
        #eef2ff;

    color:
        #5268a8;

    display:
        flex;

    align-items:
        center;

    justify-content:
        center;

    font-size:
        11px;

    font-weight:
        800;
}

.person-cell strong,
.parent-cell strong {
    display:
        block;

    color:
        #263247;

    font-size:
        11px;
}

.person-cell span,
.parent-cell span {
    display:
        block;

    margin-top:
        3px;

    color:
        #9aa4b2;

    font-size:
        8px;
}

.parent-cell {
    min-width:
        110px;
}


/* =========================================================
   PHONE
========================================================= */

.phone-number {
    color:
        #596579;

    font-size:
        10px;
}


/* =========================================================
   CHANNEL
========================================================= */

.channel-badge {
    display:
        inline-flex;

    align-items:
        center;

    gap:
        5px;

    padding:
        6px
        9px;

    border-radius:
        20px;

    background:
        #eef1f4;

    color:
        #687386;

    font-size:
        9px;

    font-weight:
        700;
}

.channel-badge i {
    width:
        5px;

    height:
        5px;

    border-radius:
        50%;

    background:
        #8792a2;
}

.channel-badge.whatsapp {
    background:
        #e7f7ef;

    color:
        #147451;
}

.channel-badge.whatsapp i {
    background:
        #16805a;
}

.channel-badge.sms {
    background:
        #eef2ff;

    color:
        #5268a8;
}

.channel-badge.sms i {
    background:
        #5268a8;
}

.channel-badge.email {
    background:
        #fff3df;

    color:
        #9a6a0b;
}

.channel-badge.email i {
    background:
        #b27a12;
}


/* =========================================================
   MESSAGE
========================================================= */

.message-cell {
    width:
        210px;

    overflow:
        hidden;

    text-overflow:
        ellipsis;
}

.message-cell span {
    display:
        block;

    overflow:
        hidden;

    text-overflow:
        ellipsis;

    white-space:
        nowrap;

    color:
        #697589;

    font-size:
        10px;
}


/* =========================================================
   STATUS
========================================================= */

.status-badge {
    display:
        inline-flex;

    align-items:
        center;

    gap:
        5px;

    padding:
        6px
        9px;

    border-radius:
        20px;

    background:
        #eef1f4;

    color:
        #687386;

    font-size:
        9px;

    font-weight:
        700;
}

.status-badge i {
    width:
        5px;

    height:
        5px;

    border-radius:
        50%;

    background:
        #8792a2;
}

.status-badge.sent {
    color:
        #147451;

    background:
        #e7f7ef;
}

.status-badge.sent i {
    background:
        #16805a;
}

.status-badge.queued {
    color:
        #9a6a0b;

    background:
        #fff5dc;
}

.status-badge.queued i {
    background:
        #b27a12;
}

.status-badge.failed {
    color:
        #b83232;

    background:
        #fdeaea;
}

.status-badge.failed i {
    background:
        #c03939;
}


/* =========================================================
   DATE
========================================================= */

.date-cell strong {
    display:
        block;

    color:
        #526076;

    font-size:
        10px;
}

.date-cell span {
    display:
        block;

    margin-top:
        3px;

    color:
        #9aa4b2;

    font-size:
        8px;
}


/* =========================================================
   EMPTY
========================================================= */

.empty-card {
    background:
        #ffffff;

    border:
        1px solid #dfe6ef;

    border-radius:
        22px
        8px
        22px
        8px;

    padding:
        55px
        25px;

    text-align:
        center;

    box-shadow:
        0 8px 22px
        rgba(35,58,90,0.05);
}

.empty-icon {
    width:
        58px;

    height:
        58px;

    margin:
        0
        auto
        14px;

    border-radius:
        18px
        6px
        18px
        6px;

    background:
        #eef2ff;

    color:
        #5268a8;

    display:
        flex;

    align-items:
        center;

    justify-content:
        center;

    font-size:
        16px;

    font-weight:
        800;
}

.empty-card h3 {
    margin:
        0;

    color:
        #263247;

    font-size:
        17px;
}

.empty-card p {
    margin:
        6px
        0
        18px;

    color:
        #8995a7;

    font-size:
        11px;
}


/* =========================================================
   BUTTON
========================================================= */

.primary-button {
    background:
        #243b7a;

    color:
        #ffffff;

    border:
        none;

    padding:
        10px
        18px;

    border-radius:
        12px
        5px
        12px
        5px;

    cursor:
        pointer;

    font-size:
        11px;

    font-weight:
        650;
}

.primary-button:hover {
    background:
        #314d98;
}


/* =========================================================
   LOADING
========================================================= */

.message-box {
    max-width:
        430px;

    margin:
        100px
        auto;

    background:
        #ffffff;

    border:
        1px solid #dfe6ef;

    border-radius:
        24px
        8px
        24px
        8px;

    padding:
        40px;

    text-align:
        center;

    box-shadow:
        0 12px 30px
        rgba(35,58,90,0.08);
}

.message-box h3 {
    margin:
        0;

    color:
        #172554;

    font-size:
        18px;
}

.message-box p {
    color:
        #8993a2;

    font-size:
        12px;

    margin:
        8px
        0
        18px;
}

.loader {
    width:
        30px;

    height:
        30px;

    border:
        3px solid #e6ebf2;

    border-top-color:
        #243b7a;

    border-radius:
        50%;

    margin:
        0
        auto
        15px;

    animation:
        notification-loader
        .8s
        linear
        infinite;
}

@keyframes notification-loader {

    to {
        transform:
            rotate(360deg);
    }

}

.error-icon {
    width:
        42px;

    height:
        42px;

    margin:
        0
        auto
        14px;

    border-radius:
        14px
        5px
        14px
        5px;

    background:
        #fdeaea;

    color:
        #c03939;

    display:
        flex;

    align-items:
        center;

    justify-content:
        center;

    font-weight:
        800;

    font-size:
        18px;
}


/* =========================================================
   RESPONSIVE
========================================================= */

@media (max-width: 1100px) {

    .summary-grid {
        grid-template-columns:
            repeat(2, 1fr);
    }

    .performance-card {
        align-items:
            flex-start;

        flex-direction:
            column;
    }

    .performance-right {
        width:
            100%;

        max-width:
            none;
    }

}

@media (max-width: 800px) {

    .notifications-page {
        padding:
            14px;
    }

    .notification-header {
        padding:
            18px;
    }

    .header-actions {
        width:
            100%;

        justify-content:
            space-between;
    }

    .filters {
        grid-template-columns:
            1fr;
    }

}

@media (max-width: 600px) {

    .summary-grid {
        grid-template-columns:
            1fr;
    }

    .header-left {
        align-items:
            flex-start;
    }

    .notification-icon {
        width:
            45px;

        height:
            45px;
    }

    .notification-header h1 {
        font-size:
            23px;
    }

    .last-updated {
        display:
            none;
    }

    .filter-heading {
        align-items:
            flex-start;

        flex-direction:
            column;
    }

    .result-row {
        align-items:
            flex-start;

        flex-direction:
            column;

        gap:
            7px;
    }

}
`,j=``,M=`c833b3c2-aed0-4b5b-be65-16fd42b4e843`;function N({authToken:e,classes:t=[]}){let[n,r]=(0,l.useState)([]),[i,a]=(0,l.useState)(``),[o,s]=(0,l.useState)(``),[c,u]=(0,l.useState)(`ACTIVE`),[d,p]=(0,l.useState)(!1),[m,h]=(0,l.useState)(!1),[g,_]=(0,l.useState)(``),[v,y]=(0,l.useState)(``),[b,x]=(0,l.useState)(!1),[S,C]=(0,l.useState)(!1),[w,T]=(0,l.useState)(null),[E,D]=(0,l.useState)(null),O={classId:``,name:``,rollNo:``,dob:``,gender:``},[k,A]=(0,l.useState)(O),N=()=>e||localStorage.getItem(`authToken`),P=async()=>{let e=N();if(!e){y(`Please login again.`);return}try{p(!0),y(``);let t=await fetch(`${j}/api/students?schoolId=${M}`,{headers:{Authorization:`Bearer ${e}`}});if(t.status===401){y(`Your session has expired. Please login again.`);return}let n=await t.json();if(!t.ok||!n.success){y(n.message||`Failed to load students.`);return}r(n.students||[])}catch(e){console.error(`Load students error:`,e),y(`Unable to connect to backend.`)}finally{p(!1)}};(0,l.useEffect)(()=>{P()},[e]);let F=(0,l.useMemo)(()=>{let e=i.trim().toLowerCase();return n.filter(t=>{let n=String(t.name||``).toLowerCase(),r=String(t.rollNo||``).toLowerCase(),i=!e||n.includes(e)||r.includes(e),a=!o||t.classId===o,s=c===`ALL`||c===`ACTIVE`&&t.active||c===`INACTIVE`&&!t.active;return i&&a&&s})},[n,i,o,c]),ee=n.length,I=n.filter(e=>e.active).length,te=n.filter(e=>!e.active).length,ne=()=>{T(null),A({...O,classId:t.length===1?t[0].id:``}),_(``),y(``),x(!0)},L=e=>{T(e),A({classId:e.classId||``,name:e.name||``,rollNo:e.rollNo||``,dob:e.dob?String(e.dob).substring(0,10):``,gender:e.gender||``}),_(``),y(``),x(!0)},R=e=>{let{name:t,value:n}=e.target;A(e=>({...e,[t]:n}))},z=async e=>{e.preventDefault();let t=N();if(!t){y(`Please login again.`);return}if(!k.classId){y(`Please select a class.`);return}if(!k.name.trim()){y(`Student name is required.`);return}if(!k.rollNo.trim()){y(`Roll number is required.`);return}try{h(!0),y(``),_(``);let e=!!w,n=e?`${j}/api/students/${w.id}`:`${j}/api/students`,r=await fetch(n,{method:e?`PUT`:`POST`,headers:{"Content-Type":`application/json`,Authorization:`Bearer ${t}`},body:JSON.stringify({schoolId:M,classId:k.classId,name:k.name.trim(),rollNo:k.rollNo.trim(),dob:k.dob||null,gender:k.gender||null})});if(r.status===401){y(`Your session has expired. Please login again.`);return}let i=await r.json();if(!r.ok||!i.success){y(i.message||`Failed to save student.`);return}x(!1),T(null),A(O),_(e?`Student updated successfully.`:`Student added successfully.`),await P()}catch(e){console.error(`Save student error:`,e),y(`Unable to connect to backend.`)}finally{h(!1)}},re=async e=>{let t=N();if(!t){y(`Please login again.`);return}try{y(``);let n=await fetch(`${j}/api/students/${e.id}?schoolId=${M}`,{headers:{Authorization:`Bearer ${t}`}});if(n.status===401){y(`Your session has expired. Please login again.`);return}let r=await n.json();if(!n.ok||!r.success){y(r.message||`Failed to load student details.`);return}D(r.student),C(!0)}catch(e){console.error(`Student details error:`,e),y(`Unable to connect to backend.`)}},ie=async e=>{let t=N();if(!t){y(`Please login again.`);return}let n=!e.active,r=n?`activate`:`deactivate`;if(window.confirm(`Are you sure you want to ${r} ${e.name}?`))try{y(``),_(``);let i=await fetch(`${j}/api/students/${e.id}/status`,{method:`PATCH`,headers:{"Content-Type":`application/json`,Authorization:`Bearer ${t}`},body:JSON.stringify({schoolId:M,active:n})});if(i.status===401){y(`Your session has expired. Please login again.`);return}let a=await i.json();if(!i.ok||!a.success){y(a.message||`Failed to ${r} student.`);return}_(n?`Student activated successfully.`:`Student deactivated successfully.`),await P()}catch(e){console.error(`Student status error:`,e),y(`Unable to connect to backend.`)}},ae=()=>{m||(x(!1),T(null),A(O),y(``))},oe=()=>{C(!1),D(null)},se=e=>{if(!e)return`-`;let t=new Date(e);return Number.isNaN(t.getTime())?`-`:t.toLocaleDateString(`en-IN`,{day:`2-digit`,month:`short`,year:`numeric`})},ce=e=>String(e||`S`).trim().charAt(0).toUpperCase()||`S`;return(0,f.jsxs)(`div`,{className:`students-page`,children:[(0,f.jsx)(`style`,{children:`
                .students-page {
                    min-height: 100%;
                    background:
                        linear-gradient(
                            180deg,
                            #f8fafc 0%,
                            #f1f5f9 100%
                        );
                    padding: 32px 36px 60px;
                    color: #172033;
                    font-family:
                        Inter,
                        ui-sans-serif,
                        system-ui,
                        -apple-system,
                        BlinkMacSystemFont,
                        "Segoe UI",
                        sans-serif;
                    box-sizing: border-box;
                }

                .students-container {
                    max-width: 1280px;
                    margin: 0 auto;
                }

                .students-header {
                    display: flex;
                    align-items: flex-end;
                    justify-content: space-between;
                    gap: 20px;
                    margin-bottom: 28px;
                }

                .students-eyebrow {
                    display: inline-flex;
                    align-items: center;
                    padding: 7px 11px;
                    border-radius: 8px;
                    background: #eaf0ff;
                    color: #3155d8;
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 1.2px;
                    text-transform: uppercase;
                    margin-bottom: 10px;
                }

                .students-title {
                    margin: 0;
                    font-size: 30px;
                    line-height: 1.15;
                    font-weight: 800;
                    letter-spacing: -0.7px;
                    color: #111827;
                }

                .students-subtitle {
                    margin: 8px 0 0;
                    color: #667085;
                    font-size: 14px;
                }

                .header-actions {
                    display: flex;
                    gap: 10px;
                    align-items: center;
                }

                .btn {
                    border: 1px solid #d7deea;
                    background: #ffffff;
                    color: #344054;
                    min-height: 40px;
                    padding: 0 15px;
                    border-radius: 9px;
                    font-size: 13px;
                    font-weight: 700;
                    cursor: pointer;
                    transition:
                        transform .15s ease,
                        box-shadow .15s ease,
                        background .15s ease;
                }

                .btn:hover {
                    transform: translateY(-1px);
                    box-shadow: 0 5px 14px rgba(16, 24, 40, .08);
                }

                .btn:disabled {
                    opacity: .55;
                    cursor: not-allowed;
                    transform: none;
                    box-shadow: none;
                }

                .btn-primary {
                    border-color: #2453d4;
                    background: #2453d4;
                    color: #ffffff;
                }

                .btn-primary:hover {
                    background: #1d46bd;
                }

                .btn-danger {
                    border-color: #fecaca;
                    color: #dc2626;
                    background: #fff7f7;
                }

                .btn-success {
                    border-color: #b7ebcc;
                    color: #087443;
                    background: #f0fdf4;
                }

                .btn-small {
                    min-height: 34px;
                    padding: 0 11px;
                    font-size: 12px;
                    border-radius: 8px;
                }

                /* SUMMARY */

                .summary-grid {
                    display: grid;
                    grid-template-columns:
                        repeat(4, minmax(0, 1fr));
                    gap: 16px;
                    margin-bottom: 22px;
                }

                .summary-card {
                    position: relative;
                    overflow: hidden;
                    background: #ffffff;
                    border: 1px solid #e1e7ef;
                    border-radius: 14px;
                    padding: 20px;
                    box-shadow:
                        0 4px 14px rgba(16, 24, 40, .045);
                }

                .summary-card::after {
                    content: "";
                    position: absolute;
                    width: 75px;
                    height: 75px;
                    border-radius: 50%;
                    right: -25px;
                    bottom: -32px;
                    background: #edf2ff;
                }

                .summary-card:nth-child(2)::after {
                    background: #ecfdf3;
                }

                .summary-card:nth-child(3)::after {
                    background: #fff1f2;
                }

                .summary-card:nth-child(4)::after {
                    background: #fff7ed;
                }

                .summary-top {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    position: relative;
                    z-index: 1;
                }

                .summary-icon {
                    width: 34px;
                    height: 34px;
                    display: grid;
                    place-items: center;
                    border-radius: 9px;
                    background: #eef3ff;
                    color: #3155d8;
                    font-size: 12px;
                    font-weight: 900;
                }

                .summary-card:nth-child(2)
                    .summary-icon {
                    background: #ecfdf3;
                    color: #079455;
                }

                .summary-card:nth-child(3)
                    .summary-icon {
                    background: #fff1f2;
                    color: #e11d48;
                }

                .summary-card:nth-child(4)
                    .summary-icon {
                    background: #fff7ed;
                    color: #ea580c;
                }

                .summary-label {
                    font-size: 11px;
                    color: #667085;
                    font-weight: 700;
                }

                .summary-number {
                    position: relative;
                    z-index: 1;
                    margin-top: 15px;
                    font-size: 28px;
                    font-weight: 800;
                    color: #101828;
                }

                .summary-foot {
                    position: relative;
                    z-index: 1;
                    margin-top: 5px;
                    font-size: 11px;
                    color: #98a2b3;
                }

                .summary-foot strong {
                    color: #079455;
                }

                /* FILTER */

                .filter-card {
                    background: #ffffff;
                    border: 1px solid #e1e7ef;
                    border-radius: 14px;
                    padding: 20px;
                    margin-bottom: 22px;
                    box-shadow:
                        0 4px 14px rgba(16, 24, 40, .045);
                }

                .filter-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 15px;
                    margin-bottom: 14px;
                }

                .filter-title {
                    margin: 0;
                    font-size: 15px;
                    font-weight: 800;
                    color: #172033;
                }

                .filter-subtitle {
                    margin: 5px 0 0;
                    color: #98a2b3;
                    font-size: 11px;
                }

                .filter-count {
                    color: #667085;
                    font-size: 12px;
                    font-weight: 700;
                }

                .filter-row {
                    display: grid;
                    grid-template-columns:
                        minmax(260px, 1.5fr)
                        minmax(170px, .7fr)
                        minmax(170px, .7fr)
                        auto
                        auto;
                    gap: 10px;
                    align-items: center;
                }

                .field-control {
                    height: 42px;
                    width: 100%;
                    box-sizing: border-box;
                    border: 1px solid #d0d5dd;
                    border-radius: 9px;
                    background: #ffffff;
                    color: #344054;
                    padding: 0 12px;
                    font-size: 13px;
                    outline: none;
                    transition:
                        border-color .15s ease,
                        box-shadow .15s ease;
                }

                .field-control:focus {
                    border-color: #3155d8;
                    box-shadow:
                        0 0 0 3px rgba(49, 85, 216, .10);
                }

                .search-wrap {
                    position: relative;
                }

                .search-icon {
                    position: absolute;
                    left: 12px;
                    top: 50%;
                    transform: translateY(-50%);
                    color: #98a2b3;
                    font-size: 14px;
                    pointer-events: none;
                }

                .search-input {
                    padding-left: 35px;
                }

                /* ALERTS */

                .alert {
                    border-radius: 10px;
                    padding: 12px 14px;
                    margin-bottom: 18px;
                    font-size: 13px;
                    font-weight: 600;
                    border: 1px solid;
                }

                .alert-success {
                    color: #087443;
                    background: #ecfdf3;
                    border-color: #b7ebcc;
                }

                .alert-error {
                    color: #b42318;
                    background: #fff1f0;
                    border-color: #fecdca;
                }

                /* TABLE */

                .table-card {
                    background: #ffffff;
                    border: 1px solid #e1e7ef;
                    border-radius: 14px;
                    overflow: hidden;
                    box-shadow:
                        0 4px 14px rgba(16, 24, 40, .045);
                }

                .table-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 15px;
                    padding: 18px 20px;
                    border-bottom: 1px solid #eaecf0;
                }

                .table-title {
                    margin: 0;
                    font-size: 15px;
                    font-weight: 800;
                    color: #172033;
                }

                .table-description {
                    margin: 4px 0 0;
                    color: #98a2b3;
                    font-size: 11px;
                }

                .records-pill {
                    display: inline-flex;
                    align-items: center;
                    padding: 8px 11px;
                    border-radius: 999px;
                    background: #f2f4f7;
                    color: #475467;
                    font-size: 11px;
                    font-weight: 800;
                    white-space: nowrap;
                }

                .table-scroll {
                    overflow-x: auto;
                }

                .students-table {
                    width: 100%;
                    border-collapse: collapse;
                    min-width: 850px;
                }

                .students-table th {
                    padding: 13px 15px;
                    text-align: left;
                    background: #f8fafc;
                    color: #667085;
                    font-size: 10px;
                    font-weight: 800;
                    text-transform: uppercase;
                    letter-spacing: .35px;
                    border-bottom: 1px solid #eaecf0;
                }

                .students-table td {
                    padding: 15px;
                    border-bottom: 1px solid #eef1f5;
                    color: #344054;
                    font-size: 12px;
                    vertical-align: middle;
                }

                .students-table tbody tr {
                    transition: background .15s ease;
                }

                .students-table tbody tr:hover {
                    background: #fafbff;
                }

                .students-table tbody tr:last-child td {
                    border-bottom: none;
                }

                .student-cell {
                    display: flex;
                    align-items: center;
                    gap: 11px;
                    min-width: 190px;
                }

                .student-avatar {
                    width: 36px;
                    height: 36px;
                    flex: 0 0 36px;
                    display: grid;
                    place-items: center;
                    border-radius: 10px;
                    background: #edf2ff;
                    color: #3155d8;
                    font-size: 13px;
                    font-weight: 900;
                }

                .student-name {
                    font-weight: 800;
                    color: #172033;
                    line-height: 1.2;
                }

                .student-meta {
                    margin-top: 4px;
                    color: #98a2b3;
                    font-size: 10px;
                }

                .roll-badge {
                    display: inline-flex;
                    padding: 6px 8px;
                    border-radius: 7px;
                    background: #f8fafc;
                    border: 1px solid #eaecf0;
                    color: #475467;
                    font-size: 11px;
                    font-weight: 800;
                }

                .class-main {
                    font-weight: 800;
                    color: #344054;
                }

                .class-section {
                    margin-top: 3px;
                    color: #98a2b3;
                    font-size: 10px;
                }

                .gender-badge {
                    display: inline-flex;
                    padding: 5px 8px;
                    border-radius: 7px;
                    background: #f2f4f7;
                    color: #667085;
                    font-size: 10px;
                    font-weight: 700;
                }

                .status-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 5px;
                    padding: 6px 9px;
                    border-radius: 999px;
                    font-size: 10px;
                    font-weight: 800;
                }

                .status-badge::before {
                    content: "";
                    width: 5px;
                    height: 5px;
                    border-radius: 50%;
                    background: currentColor;
                }

                .status-active {
                    color: #087443;
                    background: #ecfdf3;
                }

                .status-inactive {
                    color: #b42318;
                    background: #fff1f0;
                }

                .actions {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    flex-wrap: wrap;
                }

                /* EMPTY / LOADING */

                .state-box {
                    padding: 55px 20px;
                    text-align: center;
                    color: #667085;
                }

                .state-icon {
                    width: 48px;
                    height: 48px;
                    margin: 0 auto 12px;
                    display: grid;
                    place-items: center;
                    border-radius: 14px;
                    background: #f2f4f7;
                    color: #667085;
                    font-weight: 900;
                }

                .state-title {
                    margin: 0;
                    color: #344054;
                    font-size: 14px;
                    font-weight: 800;
                }

                .state-text {
                    margin: 6px 0 0;
                    font-size: 12px;
                    color: #98a2b3;
                }

                /* MODAL */

                .modal-backdrop {
                    position: fixed;
                    inset: 0;
                    z-index: 1000;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 20px;
                    background: rgba(15, 23, 42, .58);
                    backdrop-filter: blur(3px);
                }

                .modal {
                    width: min(560px, 100%);
                    max-height: 90vh;
                    overflow-y: auto;
                    background: #ffffff;
                    border-radius: 16px;
                    box-shadow:
                        0 24px 70px rgba(15, 23, 42, .25);
                }

                .modal-wide {
                    width: min(700px, 100%);
                }

                .modal-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    gap: 15px;
                    padding: 22px 24px;
                    border-bottom: 1px solid #eaecf0;
                }

                .modal-title {
                    margin: 0;
                    color: #111827;
                    font-size: 20px;
                    font-weight: 800;
                }

                .modal-subtitle {
                    margin: 5px 0 0;
                    color: #98a2b3;
                    font-size: 11px;
                }

                .modal-close {
                    width: 32px;
                    height: 32px;
                    border: 1px solid #eaecf0;
                    border-radius: 8px;
                    background: #ffffff;
                    color: #667085;
                    cursor: pointer;
                    font-size: 16px;
                }

                .modal-body {
                    padding: 24px;
                }

                .form-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 16px;
                }

                .form-field {
                    display: flex;
                    flex-direction: column;
                    gap: 7px;
                }

                .form-field.full {
                    grid-column: 1 / -1;
                }

                .form-label {
                    color: #344054;
                    font-size: 12px;
                    font-weight: 800;
                }

                .required {
                    color: #dc2626;
                }

                .modal-footer {
                    display: flex;
                    justify-content: flex-end;
                    gap: 9px;
                    padding: 17px 24px;
                    border-top: 1px solid #eaecf0;
                    background: #fafbfc;
                }

                /* DETAILS */

                .profile-header {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    padding: 18px;
                    border-radius: 12px;
                    background: #f8faff;
                    border: 1px solid #e6ebff;
                    margin-bottom: 20px;
                }

                .profile-avatar {
                    width: 54px;
                    height: 54px;
                    display: grid;
                    place-items: center;
                    border-radius: 14px;
                    background: #3155d8;
                    color: #ffffff;
                    font-size: 20px;
                    font-weight: 900;
                }

                .profile-name {
                    margin: 0;
                    font-size: 18px;
                    font-weight: 800;
                    color: #172033;
                }

                .profile-roll {
                    margin-top: 4px;
                    color: #667085;
                    font-size: 11px;
                }

                .detail-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 10px;
                }

                .detail-item {
                    padding: 13px;
                    border: 1px solid #eaecf0;
                    border-radius: 10px;
                    background: #ffffff;
                }

                .detail-label {
                    color: #98a2b3;
                    font-size: 10px;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: .3px;
                }

                .detail-value {
                    margin-top: 5px;
                    color: #344054;
                    font-size: 12px;
                    font-weight: 800;
                }

                .section-heading {
                    margin: 22px 0 10px;
                    font-size: 14px;
                    font-weight: 800;
                    color: #172033;
                }

                .parents-table {
                    width: 100%;
                    border-collapse: collapse;
                }

                .parents-table th,
                .parents-table td {
                    padding: 10px;
                    border-bottom: 1px solid #eaecf0;
                    text-align: left;
                    font-size: 11px;
                }

                .parents-table th {
                    background: #f8fafc;
                    color: #667085;
                    font-size: 9px;
                    text-transform: uppercase;
                }

                .whatsapp-enabled {
                    color: #087443;
                    background: #ecfdf3;
                    border-radius: 999px;
                    padding: 5px 8px;
                    font-weight: 800;
                }

                .whatsapp-disabled {
                    color: #667085;
                    background: #f2f4f7;
                    border-radius: 999px;
                    padding: 5px 8px;
                    font-weight: 800;
                }

                @media (max-width: 1050px) {
                    .summary-grid {
                        grid-template-columns:
                            repeat(2, minmax(0, 1fr));
                    }

                    .filter-row {
                        grid-template-columns:
                            1fr 1fr;
                    }
                }

                @media (max-width: 700px) {
                    .students-page {
                        padding: 22px 14px 40px;
                    }

                    .students-header {
                        align-items: flex-start;
                        flex-direction: column;
                    }

                    .header-actions {
                        width: 100%;
                    }

                    .header-actions .btn {
                        flex: 1;
                    }

                    .summary-grid {
                        grid-template-columns: 1fr;
                    }

                    .filter-row {
                        grid-template-columns: 1fr;
                    }

                    .filter-header {
                        align-items: flex-start;
                        flex-direction: column;
                    }

                    .form-grid {
                        grid-template-columns: 1fr;
                    }

                    .form-field.full {
                        grid-column: auto;
                    }

                    .detail-grid {
                        grid-template-columns: 1fr;
                    }

                    .modal-footer {
                        flex-direction: column-reverse;
                    }

                    .modal-footer .btn {
                        width: 100%;
                    }
                }
            `}),(0,f.jsxs)(`div`,{className:`students-container`,children:[(0,f.jsxs)(`div`,{className:`students-header`,children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{className:`students-eyebrow`,children:`School Management`}),(0,f.jsx)(`h1`,{className:`students-title`,children:`Student Management`}),(0,f.jsx)(`p`,{className:`students-subtitle`,children:`Manage students, classes and student status.`})]}),(0,f.jsxs)(`div`,{className:`header-actions`,children:[(0,f.jsx)(`button`,{className:`btn`,onClick:P,disabled:d,children:d?`Refreshing...`:`↻ Refresh`}),(0,f.jsx)(`button`,{className:`btn btn-primary`,onClick:ne,children:`+ Add Student`})]})]}),(0,f.jsxs)(`div`,{className:`summary-grid`,children:[(0,f.jsxs)(`div`,{className:`summary-card`,children:[(0,f.jsxs)(`div`,{className:`summary-top`,children:[(0,f.jsx)(`div`,{className:`summary-icon`,children:`ST`}),(0,f.jsx)(`div`,{className:`summary-label`,children:`Total Students`})]}),(0,f.jsx)(`div`,{className:`summary-number`,children:ee}),(0,f.jsx)(`div`,{className:`summary-foot`,children:`All student records`})]}),(0,f.jsxs)(`div`,{className:`summary-card`,children:[(0,f.jsxs)(`div`,{className:`summary-top`,children:[(0,f.jsx)(`div`,{className:`summary-icon`,children:`✓`}),(0,f.jsx)(`div`,{className:`summary-label`,children:`Active`})]}),(0,f.jsx)(`div`,{className:`summary-number`,children:I}),(0,f.jsx)(`div`,{className:`summary-foot`,children:(0,f.jsx)(`strong`,{children:`Currently active`})})]}),(0,f.jsxs)(`div`,{className:`summary-card`,children:[(0,f.jsxs)(`div`,{className:`summary-top`,children:[(0,f.jsx)(`div`,{className:`summary-icon`,children:`!`}),(0,f.jsx)(`div`,{className:`summary-label`,children:`Inactive`})]}),(0,f.jsx)(`div`,{className:`summary-number`,children:te}),(0,f.jsx)(`div`,{className:`summary-foot`,children:`Currently inactive`})]}),(0,f.jsxs)(`div`,{className:`summary-card`,children:[(0,f.jsxs)(`div`,{className:`summary-top`,children:[(0,f.jsx)(`div`,{className:`summary-icon`,children:`#`}),(0,f.jsx)(`div`,{className:`summary-label`,children:`Showing`})]}),(0,f.jsx)(`div`,{className:`summary-number`,children:F.length}),(0,f.jsx)(`div`,{className:`summary-foot`,children:`Matching current filters`})]})]}),g&&(0,f.jsxs)(`div`,{className:`alert alert-success`,children:[`✓ `,g]}),v&&(0,f.jsxs)(`div`,{className:`alert alert-error`,children:[`⚠ `,v]}),(0,f.jsxs)(`div`,{className:`filter-card`,children:[(0,f.jsxs)(`div`,{className:`filter-header`,children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h2`,{className:`filter-title`,children:`Find Students`}),(0,f.jsx)(`p`,{className:`filter-subtitle`,children:`Search by student name or roll number.`})]}),(0,f.jsxs)(`div`,{className:`filter-count`,children:[`Showing `,F.length,` of`,` `,n.length,` students`]})]}),(0,f.jsxs)(`div`,{className:`filter-row`,children:[(0,f.jsxs)(`div`,{className:`search-wrap`,children:[(0,f.jsx)(`span`,{className:`search-icon`,children:`🔎`}),(0,f.jsx)(`input`,{className:`field-control search-input`,type:`text`,placeholder:`Search student or roll number...`,value:i,onChange:e=>a(e.target.value)})]}),(0,f.jsxs)(`select`,{className:`field-control`,value:o,onChange:e=>s(e.target.value),children:[(0,f.jsx)(`option`,{value:``,children:`All Classes`}),t.map(e=>(0,f.jsxs)(`option`,{value:e.id,children:[e.name,` -`,` `,e.section]},e.id))]}),(0,f.jsxs)(`select`,{className:`field-control`,value:c,onChange:e=>u(e.target.value),children:[(0,f.jsx)(`option`,{value:`ACTIVE`,children:`Active Students`}),(0,f.jsx)(`option`,{value:`INACTIVE`,children:`Inactive Students`}),(0,f.jsx)(`option`,{value:`ALL`,children:`All Students`})]}),(0,f.jsx)(`button`,{className:`btn btn-primary`,onClick:ne,children:`+ Add Student`}),(0,f.jsx)(`button`,{className:`btn`,onClick:P,disabled:d,children:`↻ Refresh`})]})]}),(0,f.jsxs)(`div`,{className:`table-card`,children:[(0,f.jsxs)(`div`,{className:`table-header`,children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h2`,{className:`table-title`,children:`Student Records`}),(0,f.jsx)(`p`,{className:`table-description`,children:`Student information, class assignment and status.`})]}),(0,f.jsxs)(`div`,{className:`records-pill`,children:[F.length,` Records`]})]}),d?(0,f.jsxs)(`div`,{className:`state-box`,children:[(0,f.jsx)(`div`,{className:`state-icon`,children:`...`}),(0,f.jsx)(`p`,{className:`state-title`,children:`Loading students`}),(0,f.jsx)(`p`,{className:`state-text`,children:`Please wait while student records are loaded.`})]}):F.length===0?(0,f.jsxs)(`div`,{className:`state-box`,children:[(0,f.jsx)(`div`,{className:`state-icon`,children:`ST`}),(0,f.jsx)(`p`,{className:`state-title`,children:`No students found`}),(0,f.jsx)(`p`,{className:`state-text`,children:`Try changing your search or filters.`})]}):(0,f.jsx)(`div`,{className:`table-scroll`,children:(0,f.jsxs)(`table`,{className:`students-table`,children:[(0,f.jsx)(`thead`,{children:(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`th`,{children:`Student`}),(0,f.jsx)(`th`,{children:`Roll No`}),(0,f.jsx)(`th`,{children:`Class`}),(0,f.jsx)(`th`,{children:`Gender`}),(0,f.jsx)(`th`,{children:`Date of Birth`}),(0,f.jsx)(`th`,{children:`Status`}),(0,f.jsx)(`th`,{children:`Actions`})]})}),(0,f.jsx)(`tbody`,{children:F.map(e=>(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`td`,{children:(0,f.jsxs)(`div`,{className:`student-cell`,children:[(0,f.jsx)(`div`,{className:`student-avatar`,children:ce(e.name)}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{className:`student-name`,children:e.name}),(0,f.jsx)(`div`,{className:`student-meta`,children:`Student`})]})]})}),(0,f.jsx)(`td`,{children:(0,f.jsx)(`span`,{className:`roll-badge`,children:e.rollNo||`-`})}),(0,f.jsxs)(`td`,{children:[(0,f.jsx)(`div`,{className:`class-main`,children:e.class?.name||`-`}),(0,f.jsxs)(`div`,{className:`class-section`,children:[`Section`,` `,e.class?.section||`-`]})]}),(0,f.jsx)(`td`,{children:(0,f.jsx)(`span`,{className:`gender-badge`,children:e.gender||`-`})}),(0,f.jsx)(`td`,{children:se(e.dob)}),(0,f.jsx)(`td`,{children:(0,f.jsx)(`span`,{className:`status-badge ${e.active?`status-active`:`status-inactive`}`,children:e.active?`Active`:`Inactive`})}),(0,f.jsx)(`td`,{children:(0,f.jsxs)(`div`,{className:`actions`,children:[(0,f.jsx)(`button`,{className:`btn btn-small`,onClick:()=>re(e),children:`View`}),(0,f.jsx)(`button`,{className:`btn btn-small`,onClick:()=>L(e),children:`Edit`}),(0,f.jsx)(`button`,{className:`btn btn-small ${e.active?`btn-danger`:`btn-success`}`,onClick:()=>ie(e),children:e.active?`Deactivate`:`Activate`})]})})]},e.id))})]})})]}),b&&(0,f.jsx)(`div`,{className:`modal-backdrop`,onMouseDown:e=>{e.target===e.currentTarget&&!m&&ae()},children:(0,f.jsxs)(`div`,{className:`modal`,children:[(0,f.jsxs)(`div`,{className:`modal-header`,children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h2`,{className:`modal-title`,children:w?`Edit Student`:`Add Student`}),(0,f.jsx)(`p`,{className:`modal-subtitle`,children:w?`Update student information.`:`Enter the student's basic information.`})]}),(0,f.jsx)(`button`,{className:`modal-close`,onClick:ae,disabled:m,type:`button`,children:`×`})]}),(0,f.jsxs)(`form`,{onSubmit:z,children:[(0,f.jsxs)(`div`,{className:`modal-body`,children:[(0,f.jsxs)(`div`,{className:`form-grid`,children:[(0,f.jsxs)(`div`,{className:`form-field full`,children:[(0,f.jsxs)(`label`,{className:`form-label`,children:[`Class`,` `,(0,f.jsx)(`span`,{className:`required`,children:`*`})]}),(0,f.jsxs)(`select`,{className:`field-control`,name:`classId`,value:k.classId,onChange:R,required:!0,children:[(0,f.jsx)(`option`,{value:``,children:`Select Class`}),t.map(e=>(0,f.jsxs)(`option`,{value:e.id,children:[e.name,` -`,` `,e.section]},e.id))]})]}),(0,f.jsxs)(`div`,{className:`form-field full`,children:[(0,f.jsxs)(`label`,{className:`form-label`,children:[`Student Name`,` `,(0,f.jsx)(`span`,{className:`required`,children:`*`})]}),(0,f.jsx)(`input`,{className:`field-control`,type:`text`,name:`name`,value:k.name,onChange:R,placeholder:`Enter student name`,required:!0})]}),(0,f.jsxs)(`div`,{className:`form-field`,children:[(0,f.jsxs)(`label`,{className:`form-label`,children:[`Roll Number`,` `,(0,f.jsx)(`span`,{className:`required`,children:`*`})]}),(0,f.jsx)(`input`,{className:`field-control`,type:`text`,name:`rollNo`,value:k.rollNo,onChange:R,placeholder:`Enter roll number`,required:!0})]}),(0,f.jsxs)(`div`,{className:`form-field`,children:[(0,f.jsx)(`label`,{className:`form-label`,children:`Date of Birth`}),(0,f.jsx)(`input`,{className:`field-control`,type:`date`,name:`dob`,value:k.dob,onChange:R})]}),(0,f.jsxs)(`div`,{className:`form-field`,children:[(0,f.jsx)(`label`,{className:`form-label`,children:`Gender`}),(0,f.jsxs)(`select`,{className:`field-control`,name:`gender`,value:k.gender,onChange:R,children:[(0,f.jsx)(`option`,{value:``,children:`Select Gender`}),(0,f.jsx)(`option`,{value:`Male`,children:`Male`}),(0,f.jsx)(`option`,{value:`Female`,children:`Female`}),(0,f.jsx)(`option`,{value:`Other`,children:`Other`})]})]})]}),v&&(0,f.jsxs)(`div`,{className:`alert alert-error`,style:{marginTop:`18px`,marginBottom:0},children:[`⚠ `,v]})]}),(0,f.jsxs)(`div`,{className:`modal-footer`,children:[(0,f.jsx)(`button`,{type:`button`,className:`btn`,onClick:ae,disabled:m,children:`Cancel`}),(0,f.jsx)(`button`,{type:`submit`,className:`btn btn-primary`,disabled:m,children:m?`Saving...`:w?`Update Student`:`Add Student`})]})]})]})}),S&&E&&(0,f.jsx)(`div`,{className:`modal-backdrop`,onMouseDown:e=>{e.target===e.currentTarget&&oe()},children:(0,f.jsxs)(`div`,{className:`modal modal-wide`,children:[(0,f.jsxs)(`div`,{className:`modal-header`,children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h2`,{className:`modal-title`,children:`Student Details`}),(0,f.jsx)(`p`,{className:`modal-subtitle`,children:`Complete student information.`})]}),(0,f.jsx)(`button`,{className:`modal-close`,onClick:oe,type:`button`,children:`×`})]}),(0,f.jsxs)(`div`,{className:`modal-body`,children:[(0,f.jsxs)(`div`,{className:`profile-header`,children:[(0,f.jsx)(`div`,{className:`profile-avatar`,children:ce(E.name)}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h3`,{className:`profile-name`,children:E.name}),(0,f.jsxs)(`div`,{className:`profile-roll`,children:[`Roll No:`,` `,E.rollNo||`-`]})]})]}),(0,f.jsxs)(`div`,{className:`detail-grid`,children:[(0,f.jsxs)(`div`,{className:`detail-item`,children:[(0,f.jsx)(`div`,{className:`detail-label`,children:`Class`}),(0,f.jsx)(`div`,{className:`detail-value`,children:(e=>e?.class?`${e.class.name||`-`} - ${e.class.section||`-`}`:`-`)(E)})]}),(0,f.jsxs)(`div`,{className:`detail-item`,children:[(0,f.jsx)(`div`,{className:`detail-label`,children:`Gender`}),(0,f.jsx)(`div`,{className:`detail-value`,children:E.gender||`-`})]}),(0,f.jsxs)(`div`,{className:`detail-item`,children:[(0,f.jsx)(`div`,{className:`detail-label`,children:`Date of Birth`}),(0,f.jsx)(`div`,{className:`detail-value`,children:se(E.dob)})]}),(0,f.jsxs)(`div`,{className:`detail-item`,children:[(0,f.jsx)(`div`,{className:`detail-label`,children:`Joined Date`}),(0,f.jsx)(`div`,{className:`detail-value`,children:se(E.joinedDate)})]}),(0,f.jsxs)(`div`,{className:`detail-item`,children:[(0,f.jsx)(`div`,{className:`detail-label`,children:`Status`}),(0,f.jsx)(`div`,{className:`detail-value`,children:(0,f.jsx)(`span`,{className:`status-badge ${E.active?`status-active`:`status-inactive`}`,children:E.active?`Active`:`Inactive`})})]})]}),(0,f.jsx)(`h3`,{className:`section-heading`,children:`Parent Details`}),!E.parents||E.parents.length===0?(0,f.jsxs)(`div`,{className:`state-box`,children:[(0,f.jsx)(`p`,{className:`state-title`,children:`No parent details found`}),(0,f.jsx)(`p`,{className:`state-text`,children:`Parent information has not been added for this student.`})]}):(0,f.jsx)(`div`,{className:`table-scroll`,children:(0,f.jsxs)(`table`,{className:`parents-table`,children:[(0,f.jsx)(`thead`,{children:(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`th`,{children:`Name`}),(0,f.jsx)(`th`,{children:`Relation`}),(0,f.jsx)(`th`,{children:`Phone`}),(0,f.jsx)(`th`,{children:`WhatsApp`})]})}),(0,f.jsx)(`tbody`,{children:E.parents.map(e=>(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`td`,{children:(0,f.jsx)(`strong`,{children:e.name})}),(0,f.jsx)(`td`,{children:e.relation||`-`}),(0,f.jsx)(`td`,{children:e.phonePrimary||`-`}),(0,f.jsx)(`td`,{children:(0,f.jsx)(`span`,{className:e.whatsappEnabled?`whatsapp-enabled`:`whatsapp-disabled`,children:e.whatsappEnabled?`✓ Enabled`:`Disabled`})})]},e.id))})]})})]}),(0,f.jsx)(`div`,{className:`modal-footer`,children:(0,f.jsx)(`button`,{className:`btn`,onClick:oe,type:`button`,children:`Close`})})]})})]})]})}var P=``,F=`c833b3c2-aed0-4b5b-be65-16fd42b4e843`;function ee({authToken:e,classes:t=[],students:n=[]}){let[r,i]=(0,l.useState)([]),[a,o]=(0,l.useState)({total:0,present:0,absent:0,unmarked:0,marked:0,attendancePercentage:0}),[s,c]=(0,l.useState)(``),[u,d]=(0,l.useState)(``),[p,m]=(0,l.useState)(``),[h,g]=(0,l.useState)(``),[_,v]=(0,l.useState)(``),[y,b]=(0,l.useState)(!1),[x,S]=(0,l.useState)(``),[C,w]=(0,l.useState)(``),T=async(t={})=>{let n=e||localStorage.getItem(`authToken`);if(!n){S(`Please login again.`);return}let r={classId:t.classId===void 0?s:t.classId,studentId:t.studentId===void 0?u:t.studentId,fromDate:t.fromDate===void 0?p:t.fromDate,toDate:t.toDate===void 0?h:t.toDate,status:t.status===void 0?_:t.status};try{b(!0),S(``);let e=new URLSearchParams;e.append(`schoolId`,F),r.classId&&e.append(`classId`,r.classId),r.studentId&&e.append(`studentId`,r.studentId),r.fromDate&&e.append(`fromDate`,r.fromDate),r.toDate&&e.append(`toDate`,r.toDate),r.status&&e.append(`status`,r.status);let t=await fetch(`${P}/api/attendance-history?${e.toString()}`,{headers:{Authorization:`Bearer ${n}`}});if(t.status===401){localStorage.removeItem(`authToken`),localStorage.removeItem(`user`),S(`Your session has expired. Please login again.`);return}let a=await t.json();if(!t.ok||!a.success){S(a.message||`Failed to load attendance history.`);return}i(a.attendance||[]),o(a.summary||{total:0,present:0,absent:0,unmarked:0,marked:0,attendancePercentage:0})}catch(e){console.error(`Attendance history error:`,e),S(`Unable to connect to backend.`)}finally{b(!1)}};(0,l.useEffect)(()=>{(e||localStorage.getItem(`authToken`))&&T({classId:``,studentId:``,fromDate:``,toDate:``,status:``})},[e]);let E=()=>{if(w(``),p&&h&&p>h){w(`From Date cannot be later than To Date.`);return}T()},D=()=>{c(``),d(``),m(``),g(``),v(``),w(``),S(``),T({classId:``,studentId:``,fromDate:``,toDate:``,status:``})},O=e=>{c(e),d(``)},k=s?n.filter(e=>e.classId===s):n,A=e=>{if(!e)return`-`;let t=new Date(e);return isNaN(t.getTime())?`-`:t.toLocaleDateString(`en-IN`,{day:`2-digit`,month:`short`,year:`numeric`})},j=e=>{if(!e)return`-`;let t=new Date(e);return isNaN(t.getTime())?`-`:t.toLocaleString(`en-IN`,{day:`2-digit`,month:`short`,year:`numeric`,hour:`2-digit`,minute:`2-digit`})},M=e=>{let t=String(e||``).toUpperCase();return t===`PRESENT`?(0,f.jsxs)(`span`,{style:{...I.statusBadge,...I.presentBadge},children:[(0,f.jsx)(`span`,{style:I.statusDot,children:`●`}),`Present`]}):t===`ABSENT`?(0,f.jsxs)(`span`,{style:{...I.statusBadge,...I.absentBadge},children:[(0,f.jsx)(`span`,{style:I.statusDot,children:`●`}),`Absent`]}):(0,f.jsxs)(`span`,{style:{...I.statusBadge,...I.unmarkedBadge},children:[(0,f.jsx)(`span`,{style:I.statusDot,children:`●`}),`Unmarked`]})},N=({title:e,value:t,subtitle:n,icon:r,type:i})=>{let a=I.summaryTypes[i]||I.summaryTypes.default;return(0,f.jsxs)(`div`,{style:{...I.summaryCard,borderTop:`4px solid ${a.border}`},children:[(0,f.jsx)(`div`,{style:{...I.summaryIcon,background:a.background,color:a.color},children:r}),(0,f.jsxs)(`div`,{style:I.summaryContent,children:[(0,f.jsx)(`div`,{style:I.summaryTitle,children:e}),(0,f.jsx)(`div`,{style:I.summaryValue,children:t}),(0,f.jsx)(`div`,{style:I.summarySubtitle,children:n})]})]})};return(0,f.jsxs)(`div`,{style:I.page,children:[(0,f.jsxs)(`div`,{style:I.pageHeader,children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{style:I.breadcrumb,children:`Dashboard / Attendance History`}),(0,f.jsx)(`h1`,{style:I.pageTitle,children:`Attendance History`}),(0,f.jsx)(`p`,{style:I.pageDescription,children:`View, filter and analyze previous attendance records.`})]}),(0,f.jsxs)(`button`,{onClick:()=>T(),disabled:y,style:{...I.refreshButton,opacity:y?.65:1},children:[(0,f.jsx)(`span`,{style:I.buttonIcon,children:`↻`}),y?`Refreshing...`:`Refresh`]})]}),x&&(0,f.jsxs)(`div`,{style:I.errorBox,children:[(0,f.jsx)(`span`,{style:I.alertIcon,children:`!`}),(0,f.jsx)(`span`,{children:x})]}),(0,f.jsxs)(`div`,{style:I.panel,children:[(0,f.jsxs)(`div`,{style:I.panelHeader,children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h2`,{style:I.panelTitle,children:`Attendance Filters`}),(0,f.jsx)(`p`,{style:I.panelDescription,children:`Select filters and click Apply Filters to update the records.`})]}),(0,f.jsx)(`div`,{style:I.filterIcon,children:`☰`})]}),(0,f.jsxs)(`div`,{style:I.filterGrid,children:[(0,f.jsxs)(`div`,{style:I.field,children:[(0,f.jsx)(`label`,{style:I.label,children:`Class`}),(0,f.jsxs)(`select`,{value:s,onChange:e=>O(e.target.value),style:I.input,children:[(0,f.jsx)(`option`,{value:``,children:`All Classes`}),t.map(e=>(0,f.jsxs)(`option`,{value:e.id,children:[e.name,` -`,` `,e.section]},e.id))]})]}),(0,f.jsxs)(`div`,{style:I.field,children:[(0,f.jsx)(`label`,{style:I.label,children:`Student`}),(0,f.jsxs)(`select`,{value:u,onChange:e=>d(e.target.value),style:I.input,children:[(0,f.jsx)(`option`,{value:``,children:`All Students`}),k.map(e=>(0,f.jsxs)(`option`,{value:e.id,children:[e.rollNo,` -`,` `,e.name]},e.id))]})]}),(0,f.jsxs)(`div`,{style:I.field,children:[(0,f.jsx)(`label`,{style:I.label,children:`From Date`}),(0,f.jsx)(`input`,{type:`date`,value:p,max:h||void 0,onChange:e=>{m(e.target.value),w(``)},style:I.input})]}),(0,f.jsxs)(`div`,{style:I.field,children:[(0,f.jsx)(`label`,{style:I.label,children:`To Date`}),(0,f.jsx)(`input`,{type:`date`,value:h,min:p||void 0,onChange:e=>{g(e.target.value),w(``)},style:I.input})]}),(0,f.jsxs)(`div`,{style:I.field,children:[(0,f.jsx)(`label`,{style:I.label,children:`Attendance Status`}),(0,f.jsxs)(`select`,{value:_,onChange:e=>v(e.target.value),style:I.input,children:[(0,f.jsx)(`option`,{value:``,children:`All Status`}),(0,f.jsx)(`option`,{value:`PRESENT`,children:`Present`}),(0,f.jsx)(`option`,{value:`ABSENT`,children:`Absent`}),(0,f.jsx)(`option`,{value:`UNMARKED`,children:`Unmarked`})]})]})]}),C&&(0,f.jsxs)(`div`,{style:I.dateError,children:[(0,f.jsx)(`span`,{children:`!`}),C]}),(0,f.jsxs)(`div`,{style:I.filterActions,children:[(0,f.jsx)(`button`,{onClick:D,style:I.secondaryButton,children:`↺ Reset Filters`}),(0,f.jsx)(`button`,{onClick:E,disabled:y,style:{...I.primaryButton,opacity:y?.65:1},children:y?`Loading...`:`✓ Apply Filters`})]})]}),(0,f.jsx)(`div`,{style:I.sectionHeader,children:(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h2`,{style:I.sectionTitle,children:`Attendance Overview`}),(0,f.jsx)(`p`,{style:I.sectionDescription,children:`Summary of the currently loaded attendance records.`})]})}),(0,f.jsxs)(`div`,{style:I.summaryGrid,children:[(0,f.jsx)(N,{title:`Total Records`,value:a.total,subtitle:`Attendance entries`,icon:`▦`,type:`total`}),(0,f.jsx)(N,{title:`Present`,value:a.present,subtitle:`Students present`,icon:`✓`,type:`present`}),(0,f.jsx)(N,{title:`Absent`,value:a.absent,subtitle:`Students absent`,icon:`!`,type:`absent`}),(0,f.jsx)(N,{title:`Unmarked`,value:a.unmarked,subtitle:`Pending attendance`,icon:`○`,type:`unmarked`}),(0,f.jsx)(N,{title:`Attendance`,value:`${a.attendancePercentage}%`,subtitle:`Overall percentage`,icon:`%`,type:`percentage`})]}),(0,f.jsxs)(`div`,{style:I.recordsPanel,children:[(0,f.jsxs)(`div`,{style:I.recordsHeader,children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h2`,{style:I.panelTitle,children:`Attendance Records`}),(0,f.jsx)(`p`,{style:I.panelDescription,children:`Detailed attendance history for the selected filters.`})]}),(0,f.jsxs)(`div`,{style:I.recordCount,children:[r.length,` `,r.length===1?`Record`:`Records`]})]}),y?(0,f.jsxs)(`div`,{style:I.loadingState,children:[(0,f.jsx)(`div`,{style:I.spinner,children:`⟳`}),(0,f.jsx)(`h3`,{style:I.emptyTitle,children:`Loading attendance...`}),(0,f.jsx)(`p`,{style:I.emptyText,children:`Please wait while the attendance records are loaded.`})]}):r.length===0?(0,f.jsxs)(`div`,{style:I.emptyState,children:[(0,f.jsx)(`div`,{style:I.emptyIcon,children:`▤`}),(0,f.jsx)(`h3`,{style:I.emptyTitle,children:`No attendance records found`}),(0,f.jsx)(`p`,{style:I.emptyText,children:`Try changing your filters or selecting a different date range.`}),(0,f.jsx)(`button`,{onClick:D,style:I.secondaryButton,children:`Clear Filters`})]}):(0,f.jsx)(`div`,{style:I.tableWrapper,children:(0,f.jsxs)(`table`,{style:I.table,children:[(0,f.jsx)(`thead`,{children:(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`th`,{style:I.th,children:`Date`}),(0,f.jsx)(`th`,{style:I.th,children:`Roll No`}),(0,f.jsx)(`th`,{style:I.th,children:`Student`}),(0,f.jsx)(`th`,{style:I.th,children:`Class`}),(0,f.jsx)(`th`,{style:I.th,children:`Section`}),(0,f.jsx)(`th`,{style:I.th,children:`Status`}),(0,f.jsx)(`th`,{style:I.th,children:`Marked By`}),(0,f.jsx)(`th`,{style:I.th,children:`Marked At`})]})}),(0,f.jsx)(`tbody`,{children:r.map(e=>(0,f.jsxs)(`tr`,{style:I.tr,children:[(0,f.jsx)(`td`,{style:I.td,children:A(e.date)}),(0,f.jsx)(`td`,{style:{...I.td,fontWeight:`700`},children:e.student?.rollNo}),(0,f.jsx)(`td`,{style:I.td,children:(0,f.jsxs)(`div`,{style:I.studentCell,children:[(0,f.jsx)(`div`,{style:I.avatar,children:(e.student?.name||`?`).charAt(0).toUpperCase()}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{style:I.studentName,children:e.student?.name}),(0,f.jsx)(`div`,{style:I.studentSubtext,children:`Student`})]})]})}),(0,f.jsx)(`td`,{style:I.td,children:e.class?.name}),(0,f.jsx)(`td`,{style:I.td,children:(0,f.jsx)(`span`,{style:I.sectionBadge,children:e.class?.section})}),(0,f.jsx)(`td`,{style:I.td,children:M(e.status)}),(0,f.jsx)(`td`,{style:I.td,children:(0,f.jsxs)(`div`,{style:I.markedBy,children:[(0,f.jsx)(`span`,{style:I.userIcon,children:`👤`}),(0,f.jsx)(`span`,{children:e.markedBy?.name||`-`})]})}),(0,f.jsx)(`td`,{style:I.td,children:(0,f.jsx)(`span`,{style:I.dateTime,children:e.markedAt?j(e.markedAt):`-`})})]},e.id))})]})})]})]})}var I={page:{width:`100%`,maxWidth:`1500px`,margin:`0 auto`,padding:`28px`,boxSizing:`border-box`,background:`#f6f8fb`,minHeight:`100vh`,fontFamily:`Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,color:`#172033`},pageHeader:{display:`flex`,justifyContent:`space-between`,alignItems:`flex-end`,gap:`20px`,marginBottom:`26px`,flexWrap:`wrap`},breadcrumb:{fontSize:`13px`,color:`#718096`,marginBottom:`8px`,fontWeight:`500`},pageTitle:{margin:`0`,fontSize:`30px`,lineHeight:`1.2`,fontWeight:`800`,letterSpacing:`-0.7px`,color:`#172033`},pageDescription:{margin:`8px 0 0`,color:`#718096`,fontSize:`15px`},refreshButton:{border:`1px solid #d9e0ea`,background:`#ffffff`,color:`#334155`,borderRadius:`10px`,padding:`11px 17px`,fontSize:`14px`,fontWeight:`700`,cursor:`pointer`,boxShadow:`0 2px 6px rgba(15, 23, 42, 0.05)`},buttonIcon:{marginRight:`7px`,fontSize:`17px`},errorBox:{display:`flex`,alignItems:`center`,gap:`10px`,background:`#fff1f2`,border:`1px solid #fecdd3`,color:`#be123c`,borderRadius:`10px`,padding:`13px 16px`,marginBottom:`20px`,fontSize:`14px`,fontWeight:`600`},alertIcon:{width:`22px`,height:`22px`,borderRadius:`50%`,display:`inline-flex`,alignItems:`center`,justifyContent:`center`,background:`#e11d48`,color:`#ffffff`,fontSize:`13px`,fontWeight:`800`},panel:{background:`#ffffff`,border:`1px solid #e5eaf1`,borderRadius:`16px`,padding:`22px`,boxShadow:`0 5px 18px rgba(15, 23, 42, 0.05)`,marginBottom:`28px`},panelHeader:{display:`flex`,justifyContent:`space-between`,alignItems:`flex-start`,gap:`15px`,marginBottom:`22px`},panelTitle:{margin:`0`,fontSize:`18px`,fontWeight:`750`,color:`#172033`},panelDescription:{margin:`5px 0 0`,fontSize:`13px`,color:`#7a8799`},filterIcon:{width:`38px`,height:`38px`,borderRadius:`10px`,background:`#eef2ff`,color:`#4f46e5`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`17px`,fontWeight:`700`},filterGrid:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(190px, 1fr))`,gap:`17px`},field:{display:`flex`,flexDirection:`column`,gap:`7px`},label:{fontSize:`13px`,fontWeight:`700`,color:`#475569`},input:{width:`100%`,minHeight:`43px`,boxSizing:`border-box`,border:`1px solid #d9e0ea`,borderRadius:`9px`,background:`#ffffff`,padding:`0 12px`,color:`#1e293b`,fontSize:`14px`,outline:`none`},dateError:{marginTop:`16px`,padding:`11px 13px`,borderRadius:`9px`,background:`#fff7ed`,border:`1px solid #fed7aa`,color:`#c2410c`,fontSize:`13px`,fontWeight:`600`,display:`flex`,alignItems:`center`,gap:`8px`},filterActions:{display:`flex`,justifyContent:`flex-end`,gap:`10px`,marginTop:`22px`,flexWrap:`wrap`},primaryButton:{border:`none`,background:`#4f46e5`,color:`#ffffff`,borderRadius:`9px`,padding:`11px 18px`,fontSize:`14px`,fontWeight:`700`,cursor:`pointer`,boxShadow:`0 4px 10px rgba(79, 70, 229, 0.2)`},secondaryButton:{border:`1px solid #d9e0ea`,background:`#ffffff`,color:`#475569`,borderRadius:`9px`,padding:`10px 17px`,fontSize:`14px`,fontWeight:`700`,cursor:`pointer`},sectionHeader:{marginBottom:`14px`},sectionTitle:{margin:`0`,fontSize:`20px`,fontWeight:`800`,color:`#172033`},sectionDescription:{margin:`5px 0 0`,fontSize:`13px`,color:`#7a8799`},summaryGrid:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(190px, 1fr))`,gap:`16px`,marginBottom:`28px`},summaryCard:{background:`#ffffff`,border:`1px solid #e5eaf1`,borderRadius:`14px`,padding:`18px`,display:`flex`,alignItems:`center`,gap:`14px`,minHeight:`105px`,boxSizing:`border-box`,boxShadow:`0 4px 14px rgba(15, 23, 42, 0.04)`},summaryIcon:{width:`48px`,height:`48px`,minWidth:`48px`,borderRadius:`12px`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`20px`,fontWeight:`800`},summaryContent:{minWidth:`0`},summaryTitle:{color:`#64748b`,fontSize:`12px`,fontWeight:`700`,textTransform:`uppercase`,letterSpacing:`0.4px`},summaryValue:{marginTop:`4px`,color:`#172033`,fontSize:`25px`,lineHeight:`1.1`,fontWeight:`800`},summarySubtitle:{marginTop:`4px`,color:`#94a3b8`,fontSize:`12px`},summaryTypes:{default:{background:`#f1f5f9`,color:`#475569`,border:`#64748b`},total:{background:`#eef2ff`,color:`#4f46e5`,border:`#6366f1`},present:{background:`#ecfdf5`,color:`#059669`,border:`#10b981`},absent:{background:`#fff1f2`,color:`#e11d48`,border:`#f43f5e`},unmarked:{background:`#fffbeb`,color:`#d97706`,border:`#f59e0b`},percentage:{background:`#f0f9ff`,color:`#0284c7`,border:`#0ea5e9`}},recordsPanel:{background:`#ffffff`,border:`1px solid #e5eaf1`,borderRadius:`16px`,overflow:`hidden`,boxShadow:`0 5px 18px rgba(15, 23, 42, 0.05)`},recordsHeader:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,gap:`15px`,padding:`22px`,borderBottom:`1px solid #edf0f5`,flexWrap:`wrap`},recordCount:{background:`#f1f5f9`,color:`#475569`,borderRadius:`20px`,padding:`7px 12px`,fontSize:`12px`,fontWeight:`700`},tableWrapper:{width:`100%`,overflowX:`auto`},table:{width:`100%`,borderCollapse:`collapse`,minWidth:`1050px`},th:{textAlign:`left`,padding:`14px 16px`,background:`#f8fafc`,borderBottom:`1px solid #e5eaf1`,color:`#64748b`,fontSize:`11px`,fontWeight:`800`,textTransform:`uppercase`,letterSpacing:`0.5px`,whiteSpace:`nowrap`},td:{padding:`14px 16px`,borderBottom:`1px solid #edf0f5`,color:`#334155`,fontSize:`13px`,whiteSpace:`nowrap`,verticalAlign:`middle`},tr:{background:`#ffffff`},studentCell:{display:`flex`,alignItems:`center`,gap:`10px`},avatar:{width:`36px`,height:`36px`,borderRadius:`10px`,background:`#eef2ff`,color:`#4f46e5`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`13px`,fontWeight:`800`},studentName:{fontWeight:`700`,color:`#1e293b`},studentSubtext:{marginTop:`2px`,fontSize:`11px`,color:`#94a3b8`},sectionBadge:{display:`inline-flex`,padding:`5px 9px`,borderRadius:`7px`,background:`#f1f5f9`,color:`#475569`,fontSize:`12px`,fontWeight:`700`},statusBadge:{display:`inline-flex`,alignItems:`center`,gap:`6px`,padding:`6px 10px`,borderRadius:`20px`,fontSize:`12px`,fontWeight:`800`},statusDot:{fontSize:`9px`},presentBadge:{background:`#ecfdf5`,color:`#047857`},absentBadge:{background:`#fff1f2`,color:`#be123c`},unmarkedBadge:{background:`#fffbeb`,color:`#b45309`},markedBy:{display:`flex`,alignItems:`center`,gap:`7px`,color:`#475569`,fontWeight:`600`},userIcon:{fontSize:`12px`},dateTime:{color:`#64748b`,fontSize:`12px`},loadingState:{minHeight:`280px`,display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,padding:`30px`,textAlign:`center`},spinner:{fontSize:`34px`,color:`#4f46e5`,marginBottom:`12px`},emptyState:{minHeight:`280px`,display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,padding:`30px`,textAlign:`center`},emptyIcon:{width:`58px`,height:`58px`,borderRadius:`16px`,background:`#f1f5f9`,color:`#64748b`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`25px`,marginBottom:`14px`},emptyTitle:{margin:`0`,color:`#334155`,fontSize:`17px`,fontWeight:`750`},emptyText:{margin:`7px 0 18px`,color:`#94a3b8`,fontSize:`13px`,maxWidth:`400px`,lineHeight:`1.6`}},te=``,ne=`c833b3c2-aed0-4b5b-be65-16fd42b4e843`;function L({authToken:e}){let[t,n]=(0,l.useState)([]),[r,i]=(0,l.useState)(!1),[a,o]=(0,l.useState)(``),[s,c]=(0,l.useState)(``),[u,d]=(0,l.useState)(`ACTIVE`),[p,m]=(0,l.useState)(!1),[h,g]=(0,l.useState)(`add`),[_,v]=(0,l.useState)(null),[y,b]=(0,l.useState)(null),[x,S]=(0,l.useState)({name:``,email:``,phone:``,password:``}),C=()=>({Authorization:`Bearer ${e||localStorage.getItem(`authToken`)}`,"Content-Type":`application/json`}),w=async()=>{if(e||localStorage.getItem(`authToken`))try{i(!0),o(``);let e=await fetch(`${te}/api/users?schoolId=${ne}`,{headers:C()}),t=await e.json();if(e.status===401){localStorage.removeItem(`authToken`),localStorage.removeItem(`user`),o(`Your session has expired. Please login again.`);return}if(!e.ok){o(t.message||`Failed to load teachers.`);return}if(t.success){let e=(t.users||[]).filter(e=>e.role===`TEACHER`);n(e)}else o(t.message||`Failed to load teachers.`)}catch(e){console.error(`Load teachers error:`,e),o(`Failed to connect to backend.`)}finally{i(!1)}};(0,l.useEffect)(()=>{w()},[e]);let T=(0,l.useMemo)(()=>{let e=s.trim().toLowerCase();return t.filter(t=>{let n=!e||t.name?.toLowerCase().includes(e)||t.email?.toLowerCase().includes(e)||String(t.phone||``).toLowerCase().includes(e),r=u===`ALL`||u===`ACTIVE`&&t.active||u===`INACTIVE`&&!t.active;return n&&r})},[t,s,u]),E=t.length,D=t.filter(e=>e.active).length,O=t.filter(e=>!e.active).length,k=T.length,A=t.filter(e=>e.assignedClasses&&e.assignedClasses.length>0).length,j=()=>{g(`add`),v(null),S({name:``,email:``,phone:``,password:``}),o(``),m(!0)},M=e=>{g(`edit`),v(e),S({name:e.name||``,email:e.email||``,phone:e.phone||``,password:``}),o(``),m(!0)},N=()=>{m(!1),v(null),S({name:``,email:``,phone:``,password:``})},P=(e,t)=>{S(n=>({...n,[e]:t}))},F=async e=>{if(e.preventDefault(),!x.name.trim()||!x.email.trim()){o(`Teacher name and email are required.`);return}if(h===`add`&&!x.password){o(`Password is required when creating a teacher.`);return}if(x.password&&x.password.length<6){o(`Password must be at least 6 characters.`);return}try{i(!0),o(``);let e=h===`edit`,t=e?`${te}/api/users/${_.id}`:`${te}/api/users`,n=e?`PUT`:`POST`,r={schoolId:ne,name:x.name.trim(),email:x.email.trim().toLowerCase(),phone:x.phone.trim()||null,role:`TEACHER`};(!e||x.password)&&(r.password=x.password);let a=await fetch(t,{method:n,headers:C(),body:JSON.stringify(r)}),s=await a.json();if(a.status===401){o(`Your session has expired. Please login again.`);return}if(!a.ok){o(s.message||`Failed to save teacher.`);return}N(),o(e?`Teacher updated successfully.`:`Teacher added successfully.`),await w()}catch(e){console.error(`Save teacher error:`,e),o(`Failed to connect to backend.`)}finally{i(!1)}},ee=async e=>{try{o(``);let t=await fetch(`${te}/api/users/${e.id}?schoolId=${ne}`,{headers:C()}),n=await t.json();if(!t.ok){o(n.message||`Failed to load teacher details.`);return}n.success&&b(n.user||n.teacher)}catch(e){console.error(`View teacher error:`,e),o(`Failed to connect to backend.`)}},I=async e=>{let t=!e.active,n=t?`activate`:`deactivate`;if(window.confirm(`Are you sure you want to ${n} ${e.name}?`))try{i(!0),o(``);let n=await fetch(`${te}/api/users/${e.id}/status`,{method:`PATCH`,headers:C(),body:JSON.stringify({schoolId:ne,active:t})}),r=await n.json();if(!n.ok){o(r.message||`Failed to update teacher status.`);return}o(t?`Teacher activated successfully.`:`Teacher deactivated successfully.`),await w()}catch(e){console.error(`Teacher status error:`,e),o(`Failed to connect to backend.`)}finally{i(!1)}},L=()=>{c(``),d(`ACTIVE`)},R={background:`#ffffff`,border:`1px solid #e4e7ec`,borderRadius:`14px`,boxShadow:`0 4px 14px rgba(16,24,40,0.04)`},z={width:`100%`,height:`40px`,boxSizing:`border-box`,border:`1px solid #d0d5dd`,borderRadius:`8px`,padding:`0 12px`,background:`#ffffff`,color:`#344054`,fontSize:`13px`,outline:`none`},re={height:`38px`,padding:`0 15px`,border:`none`,borderRadius:`8px`,background:`#5146e5`,color:`#ffffff`,fontSize:`12px`,fontWeight:700,cursor:`pointer`,whiteSpace:`nowrap`},ie={height:`38px`,padding:`0 14px`,border:`1px solid #d0d5dd`,borderRadius:`8px`,background:`#ffffff`,color:`#344054`,fontSize:`12px`,fontWeight:600,cursor:`pointer`,whiteSpace:`nowrap`};return(0,f.jsxs)(`div`,{style:{minHeight:`100%`,background:`#f5f7fb`,padding:`28px 36px 45px`,boxSizing:`border-box`,color:`#101828`},children:[(0,f.jsxs)(`div`,{style:{marginBottom:`26px`},children:[(0,f.jsxs)(`div`,{style:{fontSize:`11px`,color:`#667085`,marginBottom:`10px`},children:[`Dashboard`,` / `,(0,f.jsx)(`span`,{style:{color:`#5146e5`},children:`Teacher Management`})]}),(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`flex-end`,justifyContent:`space-between`,gap:`20px`},children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h1`,{style:{margin:`0 0 5px`,fontSize:`28px`,lineHeight:`34px`,fontWeight:800,letterSpacing:`-0.5px`},children:`Teacher Management`}),(0,f.jsx)(`p`,{style:{margin:0,color:`#667085`,fontSize:`13px`},children:`Manage teacher accounts, contact details and class assignments.`})]}),(0,f.jsxs)(`button`,{onClick:w,disabled:r,style:{...ie,minWidth:`92px`},children:[`↻`,` `,r?`Loading`:`Refresh`]})]})]}),(0,f.jsxs)(`div`,{style:{...R,padding:`20px`,marginBottom:`26px`},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`flex-start`,gap:`20px`,marginBottom:`18px`},children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h3`,{style:{margin:`0 0 5px`,fontSize:`15px`,fontWeight:700},children:`Teacher Filters`}),(0,f.jsx)(`p`,{style:{margin:0,color:`#667085`,fontSize:`11px`},children:`Search and filter teacher accounts.`})]}),(0,f.jsx)(`div`,{style:{width:`34px`,height:`34px`,borderRadius:`9px`,background:`#eef2ff`,color:`#5146e5`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`17px`},children:`☰`})]}),(0,f.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`2fr 1fr`,gap:`14px`},children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`label`,{style:{display:`block`,marginBottom:`7px`,fontSize:`11px`,fontWeight:700,color:`#344054`},children:`Search Teacher`}),(0,f.jsx)(`input`,{type:`text`,value:s,onChange:e=>c(e.target.value),placeholder:`Search teacher name, email or phone...`,style:z})]}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`label`,{style:{display:`block`,marginBottom:`7px`,fontSize:`11px`,fontWeight:700,color:`#344054`},children:`Teacher Status`}),(0,f.jsxs)(`select`,{value:u,onChange:e=>d(e.target.value),style:z,children:[(0,f.jsx)(`option`,{value:`ACTIVE`,children:`Active Teachers`}),(0,f.jsx)(`option`,{value:`INACTIVE`,children:`Inactive Teachers`}),(0,f.jsx)(`option`,{value:`ALL`,children:`All Teachers`})]})]})]}),(0,f.jsxs)(`div`,{style:{display:`flex`,justifyContent:`flex-end`,gap:`9px`,marginTop:`16px`},children:[(0,f.jsx)(`button`,{onClick:L,style:ie,children:`↻ Reset Filters`}),(0,f.jsx)(`button`,{onClick:()=>c(s.trim()),style:re,children:`✓ Apply Filters`}),(0,f.jsx)(`button`,{onClick:j,style:{...re,background:`#101828`},children:`+ Add Teacher`})]})]}),(0,f.jsxs)(`div`,{style:{textAlign:`center`,marginBottom:`15px`},children:[(0,f.jsx)(`h2`,{style:{margin:`0 0 5px`,fontSize:`18px`,fontWeight:800},children:`Teacher Overview`}),(0,f.jsx)(`p`,{style:{margin:0,color:`#667085`,fontSize:`11px`},children:`Summary of the currently loaded teacher accounts.`})]}),(0,f.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(5, 1fr)`,gap:`14px`,marginBottom:`25px`},children:[(0,f.jsxs)(`div`,{style:{...R,borderTop:`3px solid #6366f1`,padding:`15px`},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,f.jsx)(`div`,{style:{width:`36px`,height:`36px`,borderRadius:`10px`,background:`#eef2ff`,color:`#5146e5`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`16px`},children:`▦`}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,fontWeight:700,color:`#667085`,textTransform:`uppercase`},children:`Total Teachers`}),(0,f.jsx)(`div`,{style:{marginTop:`3px`,fontSize:`21px`,fontWeight:800},children:E})]})]}),(0,f.jsx)(`div`,{style:{marginTop:`9px`,fontSize:`10px`,color:`#98a2b3`},children:`All teacher accounts`})]}),(0,f.jsxs)(`div`,{style:{...R,borderTop:`3px solid #10b981`,padding:`15px`},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,f.jsx)(`div`,{style:{width:`36px`,height:`36px`,borderRadius:`10px`,background:`#ecfdf3`,color:`#059669`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`18px`},children:`✓`}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,fontWeight:700,color:`#667085`,textTransform:`uppercase`},children:`Active`}),(0,f.jsx)(`div`,{style:{marginTop:`3px`,fontSize:`21px`,fontWeight:800},children:D})]})]}),(0,f.jsx)(`div`,{style:{marginTop:`9px`,fontSize:`10px`,color:`#98a2b3`},children:`Currently active`})]}),(0,f.jsxs)(`div`,{style:{...R,borderTop:`3px solid #ef4444`,padding:`15px`},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,f.jsx)(`div`,{style:{width:`36px`,height:`36px`,borderRadius:`10px`,background:`#fef2f2`,color:`#dc2626`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`18px`},children:`!`}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,fontWeight:700,color:`#667085`,textTransform:`uppercase`},children:`Inactive`}),(0,f.jsx)(`div`,{style:{marginTop:`3px`,fontSize:`21px`,fontWeight:800},children:O})]})]}),(0,f.jsx)(`div`,{style:{marginTop:`9px`,fontSize:`10px`,color:`#98a2b3`},children:`Currently inactive`})]}),(0,f.jsxs)(`div`,{style:{...R,borderTop:`3px solid #0ea5e9`,padding:`15px`},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,f.jsx)(`div`,{style:{width:`36px`,height:`36px`,borderRadius:`10px`,background:`#eff6ff`,color:`#0284c7`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`17px`},children:`#`}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,fontWeight:700,color:`#667085`,textTransform:`uppercase`},children:`Assigned`}),(0,f.jsx)(`div`,{style:{marginTop:`3px`,fontSize:`21px`,fontWeight:800},children:A})]})]}),(0,f.jsx)(`div`,{style:{marginTop:`9px`,fontSize:`10px`,color:`#98a2b3`},children:`Teachers with classes`})]}),(0,f.jsxs)(`div`,{style:{...R,borderTop:`3px solid #f59e0b`,padding:`15px`},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,f.jsx)(`div`,{style:{width:`36px`,height:`36px`,borderRadius:`10px`,background:`#fffbeb`,color:`#d97706`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`17px`},children:`%`}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,fontWeight:700,color:`#667085`,textTransform:`uppercase`},children:`Showing`}),(0,f.jsx)(`div`,{style:{marginTop:`3px`,fontSize:`21px`,fontWeight:800},children:k})]})]}),(0,f.jsx)(`div`,{style:{marginTop:`9px`,fontSize:`10px`,color:`#98a2b3`},children:`Matching current filters`})]})]}),a&&(0,f.jsx)(`div`,{style:{...R,marginBottom:`18px`,padding:`12px 15px`,background:a.toLowerCase().includes(`success`)?`#ecfdf3`:`#fef3f2`,borderColor:a.toLowerCase().includes(`success`)?`#a6f4c5`:`#fecdca`,color:a.toLowerCase().includes(`success`)?`#067647`:`#b42318`,fontSize:`12px`},children:a}),(0,f.jsxs)(`div`,{style:{...R,overflow:`hidden`},children:[(0,f.jsxs)(`div`,{style:{padding:`19px 20px`,display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`15px`},children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h3`,{style:{margin:`0 0 4px`,fontSize:`15px`,fontWeight:800},children:`Teacher Records`}),(0,f.jsx)(`p`,{style:{margin:0,fontSize:`11px`,color:`#667085`},children:`Detailed teacher account information.`})]}),(0,f.jsxs)(`div`,{style:{padding:`7px 12px`,borderRadius:`999px`,background:`#f2f4f7`,color:`#475467`,fontSize:`11px`,fontWeight:700,whiteSpace:`nowrap`},children:[T.length,` `,`Records`]})]}),r&&t.length===0?(0,f.jsxs)(`div`,{style:{padding:`65px 20px`,textAlign:`center`,borderTop:`1px solid #eaecf0`},children:[(0,f.jsx)(`div`,{style:{fontSize:`28px`,marginBottom:`10px`},children:`⏳`}),(0,f.jsx)(`div`,{style:{fontSize:`14px`,fontWeight:700},children:`Loading teacher records...`}),(0,f.jsx)(`div`,{style:{marginTop:`5px`,color:`#667085`,fontSize:`11px`},children:`Please wait.`})]}):T.length===0?(0,f.jsxs)(`div`,{style:{padding:`65px 20px`,textAlign:`center`,borderTop:`1px solid #eaecf0`},children:[(0,f.jsx)(`div`,{style:{fontSize:`32px`,marginBottom:`10px`},children:`👨‍🏫`}),(0,f.jsx)(`div`,{style:{fontSize:`15px`,fontWeight:700},children:`No teachers found`}),(0,f.jsx)(`div`,{style:{marginTop:`6px`,color:`#667085`,fontSize:`11px`},children:`Try changing your filters or add a new teacher.`}),(0,f.jsx)(`div`,{style:{marginTop:`15px`},children:(0,f.jsx)(`button`,{onClick:j,style:re,children:`+ Add Teacher`})})]}):(0,f.jsx)(`div`,{style:{width:`100%`,overflowX:`auto`,borderTop:`1px solid #eaecf0`},children:(0,f.jsxs)(`table`,{style:{width:`100%`,minWidth:`1000px`,borderCollapse:`collapse`,fontSize:`12px`},children:[(0,f.jsx)(`thead`,{children:(0,f.jsx)(`tr`,{style:{background:`#f8fafc`},children:[`Teacher`,`Email`,`Phone`,`Role`,`Classes`,`Status`,`Actions`].map(e=>(0,f.jsx)(`th`,{style:{padding:`12px 13px`,textAlign:`left`,borderBottom:`1px solid #e4e7ec`,color:`#667085`,fontSize:`10px`,fontWeight:800,textTransform:`uppercase`,letterSpacing:`0.3px`,whiteSpace:`nowrap`},children:e},e))})}),(0,f.jsx)(`tbody`,{children:T.map(e=>(0,f.jsxs)(`tr`,{style:{background:`#ffffff`},children:[(0,f.jsx)(`td`,{style:{padding:`14px 13px`,borderBottom:`1px solid #eef2f6`,whiteSpace:`nowrap`},children:(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,f.jsx)(`div`,{style:{width:`34px`,height:`34px`,borderRadius:`9px`,background:`#eef2ff`,color:`#5146e5`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontWeight:800,fontSize:`13px`},children:(e.name||`T`).charAt(0).toUpperCase()}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{style:{fontWeight:700,color:`#172033`},children:e.name}),(0,f.jsx)(`div`,{style:{marginTop:`3px`,fontSize:`10px`,color:`#98a2b3`},children:`Teacher`})]})]})}),(0,f.jsx)(`td`,{style:{padding:`14px 13px`,borderBottom:`1px solid #eef2f6`,color:`#475467`,whiteSpace:`nowrap`},children:e.email}),(0,f.jsx)(`td`,{style:{padding:`14px 13px`,borderBottom:`1px solid #eef2f6`,color:`#475467`,whiteSpace:`nowrap`},children:e.phone||`-`}),(0,f.jsx)(`td`,{style:{padding:`14px 13px`,borderBottom:`1px solid #eef2f6`,whiteSpace:`nowrap`},children:(0,f.jsx)(`span`,{style:{display:`inline-flex`,padding:`5px 9px`,borderRadius:`999px`,background:`#eef2ff`,color:`#4338ca`,fontSize:`10px`,fontWeight:700},children:e.role||`TEACHER`})}),(0,f.jsx)(`td`,{style:{padding:`14px 13px`,borderBottom:`1px solid #eef2f6`,whiteSpace:`nowrap`},children:e.assignedClasses?.length>0?(0,f.jsxs)(`span`,{style:{display:`inline-flex`,padding:`5px 9px`,borderRadius:`999px`,background:`#eff6ff`,color:`#0369a1`,fontSize:`10px`,fontWeight:700},children:[e.assignedClasses.length,` `,`Assigned`]}):(0,f.jsx)(`span`,{style:{display:`inline-flex`,padding:`5px 9px`,borderRadius:`999px`,background:`#f2f4f7`,color:`#667085`,fontSize:`10px`,fontWeight:700},children:`None`})}),(0,f.jsx)(`td`,{style:{padding:`14px 13px`,borderBottom:`1px solid #eef2f6`,whiteSpace:`nowrap`},children:(0,f.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:`4px`,padding:`5px 9px`,borderRadius:`999px`,background:e.active?`#ecfdf3`:`#fef2f2`,color:e.active?`#067647`:`#b42318`,fontSize:`10px`,fontWeight:700},children:[`●`,` `,e.active?`Active`:`Inactive`]})}),(0,f.jsx)(`td`,{style:{padding:`14px 13px`,borderBottom:`1px solid #eef2f6`,whiteSpace:`nowrap`},children:(0,f.jsxs)(`div`,{style:{display:`flex`,gap:`6px`},children:[(0,f.jsx)(`button`,{onClick:()=>ee(e),style:{height:`30px`,padding:`0 9px`,border:`1px solid #d0d5dd`,borderRadius:`6px`,background:`#ffffff`,color:`#344054`,fontSize:`10px`,fontWeight:700,cursor:`pointer`},children:`View`}),(0,f.jsx)(`button`,{onClick:()=>M(e),style:{height:`30px`,padding:`0 9px`,border:`1px solid #d0d5dd`,borderRadius:`6px`,background:`#ffffff`,color:`#344054`,fontSize:`10px`,fontWeight:700,cursor:`pointer`},children:`Edit`}),(0,f.jsx)(`button`,{onClick:()=>I(e),style:{height:`30px`,padding:`0 9px`,border:e.active?`1px solid #fecdca`:`1px solid #a6f4c5`,borderRadius:`6px`,background:e.active?`#fff5f5`:`#f0fdf4`,color:e.active?`#b42318`:`#067647`,fontSize:`10px`,fontWeight:700,cursor:`pointer`},children:e.active?`Deactivate`:`Activate`})]})})]},e.id))})]})})]}),p&&(0,f.jsx)(`div`,{style:{position:`fixed`,inset:0,background:`rgba(15,23,42,0.58)`,backdropFilter:`blur(3px)`,display:`flex`,alignItems:`center`,justifyContent:`center`,padding:`20px`,zIndex:1e3},onMouseDown:e=>{e.target===e.currentTarget&&N()},children:(0,f.jsxs)(`div`,{style:{width:`100%`,maxWidth:`620px`,maxHeight:`92vh`,background:`#ffffff`,borderRadius:`16px`,boxShadow:`0 24px 70px rgba(15,23,42,0.25)`,overflow:`hidden`,display:`flex`,flexDirection:`column`},children:[(0,f.jsxs)(`div`,{style:{padding:`20px 24px`,borderBottom:`1px solid #eaecf0`,display:`flex`,alignItems:`center`,justifyContent:`space-between`},children:[(0,f.jsxs)(`div`,{children:[(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,f.jsx)(`div`,{style:{width:`38px`,height:`38px`,borderRadius:`10px`,background:`#eef2ff`,color:`#5146e5`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`18px`},children:`👨‍🏫`}),(0,f.jsx)(`h2`,{style:{margin:0,fontSize:`20px`,fontWeight:800},children:h===`edit`?`Edit Teacher`:`Add Teacher`})]}),(0,f.jsx)(`p`,{style:{margin:`7px 0 0 48px`,fontSize:`12px`,color:`#667085`},children:h===`edit`?`Update teacher account and contact details.`:`Create a teacher account for your school.`})]}),(0,f.jsx)(`button`,{type:`button`,onClick:N,disabled:r,style:{width:`36px`,height:`36px`,border:`1px solid #e4e7ec`,borderRadius:`8px`,background:`#ffffff`,color:`#667085`,fontSize:`22px`,cursor:`pointer`},children:`×`})]}),(0,f.jsx)(`div`,{style:{padding:`24px`,overflowY:`auto`},children:(0,f.jsxs)(`form`,{onSubmit:F,children:[(0,f.jsxs)(`div`,{style:{marginBottom:`22px`},children:[(0,f.jsx)(`h3`,{style:{margin:`0 0 5px`,fontSize:`15px`,fontWeight:800},children:`Account Information`}),(0,f.jsx)(`p`,{style:{margin:0,color:`#667085`,fontSize:`11px`},children:`Enter the teacher's login and contact information.`})]}),(0,f.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2,minmax(0,1fr))`,gap:`18px`},children:[(0,f.jsxs)(`div`,{style:{gridColumn:`1 / -1`},children:[(0,f.jsxs)(`label`,{style:{display:`block`,marginBottom:`7px`,fontSize:`12px`,fontWeight:700,color:`#344054`},children:[`Teacher Name`,` `,(0,f.jsx)(`span`,{style:{color:`#d92d20`},children:`*`})]}),(0,f.jsx)(`input`,{type:`text`,value:x.name,onChange:e=>P(`name`,e.target.value),placeholder:`Enter teacher name`,style:z})]}),(0,f.jsxs)(`div`,{children:[(0,f.jsxs)(`label`,{style:{display:`block`,marginBottom:`7px`,fontSize:`12px`,fontWeight:700,color:`#344054`},children:[`Email`,` `,(0,f.jsx)(`span`,{style:{color:`#d92d20`},children:`*`})]}),(0,f.jsx)(`input`,{type:`email`,value:x.email,onChange:e=>P(`email`,e.target.value),placeholder:`teacher@example.com`,style:z})]}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`label`,{style:{display:`block`,marginBottom:`7px`,fontSize:`12px`,fontWeight:700,color:`#344054`},children:`Phone`}),(0,f.jsx)(`input`,{type:`tel`,value:x.phone,onChange:e=>P(`phone`,e.target.value),placeholder:`Enter phone number`,style:z})]}),(0,f.jsxs)(`div`,{style:{gridColumn:`1 / -1`},children:[(0,f.jsx)(`label`,{style:{display:`block`,marginBottom:`7px`,fontSize:`12px`,fontWeight:700,color:`#344054`},children:`Password`}),(0,f.jsx)(`input`,{type:`password`,value:x.password,onChange:e=>P(`password`,e.target.value),placeholder:h===`edit`?`Leave empty to keep current password`:`Minimum 6 characters`,style:z}),(0,f.jsx)(`div`,{style:{marginTop:`6px`,fontSize:`10px`,color:`#98a2b3`},children:h===`edit`?`Leave the password empty if you do not want to change it.`:`Password must contain at least 6 characters.`})]})]}),a&&(0,f.jsx)(`div`,{style:{marginTop:`20px`,padding:`10px 12px`,borderRadius:`8px`,background:`#fef3f2`,border:`1px solid #fecdca`,color:`#b42318`,fontSize:`12px`},children:a}),(0,f.jsxs)(`div`,{style:{marginTop:`25px`,paddingTop:`17px`,borderTop:`1px solid #eaecf0`,display:`flex`,justifyContent:`flex-end`,gap:`9px`},children:[(0,f.jsx)(`button`,{type:`button`,onClick:N,disabled:r,style:ie,children:`Cancel`}),(0,f.jsx)(`button`,{type:`submit`,disabled:r,style:{...re,background:r?`#98a2b3`:`#5146e5`},children:r?`Saving...`:h===`edit`?`Update Teacher`:`Add Teacher`})]})]})})]})}),y&&(0,f.jsx)(`div`,{style:{position:`fixed`,inset:0,background:`rgba(15,23,42,0.58)`,backdropFilter:`blur(3px)`,display:`flex`,alignItems:`center`,justifyContent:`center`,padding:`20px`,zIndex:1e3},onMouseDown:e=>{e.target===e.currentTarget&&b(null)},children:(0,f.jsxs)(`div`,{style:{width:`100%`,maxWidth:`720px`,maxHeight:`92vh`,background:`#ffffff`,borderRadius:`16px`,boxShadow:`0 24px 70px rgba(15,23,42,0.25)`,overflow:`hidden`,display:`flex`,flexDirection:`column`},children:[(0,f.jsxs)(`div`,{style:{padding:`20px 24px`,borderBottom:`1px solid #eaecf0`,display:`flex`,alignItems:`center`,justifyContent:`space-between`},children:[(0,f.jsx)(`div`,{children:(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,f.jsx)(`div`,{style:{width:`40px`,height:`40px`,borderRadius:`10px`,background:`#eef2ff`,color:`#5146e5`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontWeight:800},children:(y.name||`T`).charAt(0).toUpperCase()}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h2`,{style:{margin:0,fontSize:`20px`,fontWeight:800},children:`Teacher Details`}),(0,f.jsx)(`p`,{style:{margin:`4px 0 0`,fontSize:`11px`,color:`#667085`},children:`Teacher account and assigned class information.`})]})]})}),(0,f.jsx)(`button`,{onClick:()=>b(null),style:{width:`36px`,height:`36px`,border:`1px solid #e4e7ec`,borderRadius:`8px`,background:`#ffffff`,color:`#667085`,fontSize:`22px`,cursor:`pointer`},children:`×`})]}),(0,f.jsxs)(`div`,{style:{padding:`24px`,overflowY:`auto`},children:[(0,f.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2,minmax(0,1fr))`,gap:`12px`,marginBottom:`22px`},children:[(0,f.jsxs)(`div`,{style:{padding:`14px`,border:`1px solid #eaecf0`,borderRadius:`9px`},children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,color:`#667085`,fontWeight:800},children:`TEACHER NAME`}),(0,f.jsx)(`div`,{style:{marginTop:`6px`,fontSize:`14px`,fontWeight:700},children:y.name||`-`})]}),(0,f.jsxs)(`div`,{style:{padding:`14px`,border:`1px solid #eaecf0`,borderRadius:`9px`},children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,color:`#667085`,fontWeight:800},children:`EMAIL`}),(0,f.jsx)(`div`,{style:{marginTop:`6px`,fontSize:`13px`,fontWeight:600,wordBreak:`break-word`},children:y.email||`-`})]}),(0,f.jsxs)(`div`,{style:{padding:`14px`,border:`1px solid #eaecf0`,borderRadius:`9px`},children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,color:`#667085`,fontWeight:800},children:`PHONE`}),(0,f.jsx)(`div`,{style:{marginTop:`6px`,fontSize:`13px`,fontWeight:700},children:y.phone||`-`})]}),(0,f.jsxs)(`div`,{style:{padding:`14px`,border:`1px solid #eaecf0`,borderRadius:`9px`},children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,color:`#667085`,fontWeight:800},children:`ROLE`}),(0,f.jsx)(`div`,{style:{marginTop:`6px`},children:(0,f.jsx)(`span`,{style:{display:`inline-flex`,padding:`5px 9px`,borderRadius:`999px`,background:`#eef2ff`,color:`#4338ca`,fontSize:`10px`,fontWeight:700},children:y.role||`TEACHER`})})]}),(0,f.jsxs)(`div`,{style:{padding:`14px`,border:`1px solid #eaecf0`,borderRadius:`9px`},children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,color:`#667085`,fontWeight:800},children:`STATUS`}),(0,f.jsx)(`div`,{style:{marginTop:`6px`},children:(0,f.jsxs)(`span`,{style:{display:`inline-flex`,padding:`5px 9px`,borderRadius:`999px`,background:y.active?`#ecfdf3`:`#fef2f2`,color:y.active?`#067647`:`#b42318`,fontSize:`10px`,fontWeight:700},children:[`●`,` `,y.active?`Active`:`Inactive`]})})]}),(0,f.jsxs)(`div`,{style:{padding:`14px`,border:`1px solid #eaecf0`,borderRadius:`9px`},children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,color:`#667085`,fontWeight:800},children:`CREATED`}),(0,f.jsx)(`div`,{style:{marginTop:`6px`,fontSize:`12px`,fontWeight:600},children:y.createdAt?new Date(y.createdAt).toLocaleString():`-`})]}),(0,f.jsxs)(`div`,{style:{padding:`14px`,border:`1px solid #eaecf0`,borderRadius:`9px`,gridColumn:`1 / -1`},children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,color:`#667085`,fontWeight:800},children:`LAST LOGIN`}),(0,f.jsx)(`div`,{style:{marginTop:`6px`,fontSize:`12px`,fontWeight:600},children:y.lastLoginAt?new Date(y.lastLoginAt).toLocaleString():`Never`})]})]}),(0,f.jsxs)(`div`,{style:{padding:`17px`,background:`#f8fafc`,border:`1px solid #eaecf0`,borderRadius:`10px`},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,marginBottom:`13px`},children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h3`,{style:{margin:`0 0 4px`,fontSize:`14px`,fontWeight:800},children:`Assigned Classes`}),(0,f.jsx)(`p`,{style:{margin:0,color:`#667085`,fontSize:`10px`},children:`Classes currently assigned to this teacher.`})]}),(0,f.jsxs)(`span`,{style:{padding:`6px 10px`,borderRadius:`999px`,background:`#eef2ff`,color:`#4338ca`,fontSize:`10px`,fontWeight:700},children:[y.assignedClasses?.length||0,` `,`Classes`]})]}),!y.assignedClasses||y.assignedClasses.length===0?(0,f.jsx)(`div`,{style:{padding:`30px 15px`,textAlign:`center`,background:`#ffffff`,border:`1px solid #eaecf0`,borderRadius:`8px`,color:`#667085`,fontSize:`11px`},children:`No classes assigned.`}):(0,f.jsx)(`div`,{style:{overflowX:`auto`,background:`#ffffff`,border:`1px solid #eaecf0`,borderRadius:`8px`},children:(0,f.jsxs)(`table`,{style:{width:`100%`,minWidth:`560px`,borderCollapse:`collapse`,fontSize:`11px`},children:[(0,f.jsx)(`thead`,{children:(0,f.jsxs)(`tr`,{style:{background:`#f8fafc`},children:[(0,f.jsx)(`th`,{style:{padding:`10px 12px`,textAlign:`left`,color:`#667085`,fontSize:`9px`,fontWeight:800,borderBottom:`1px solid #eaecf0`},children:`Class`}),(0,f.jsx)(`th`,{style:{padding:`10px 12px`,textAlign:`left`,color:`#667085`,fontSize:`9px`,fontWeight:800,borderBottom:`1px solid #eaecf0`},children:`Section`}),(0,f.jsx)(`th`,{style:{padding:`10px 12px`,textAlign:`left`,color:`#667085`,fontSize:`9px`,fontWeight:800,borderBottom:`1px solid #eaecf0`},children:`Students`}),(0,f.jsx)(`th`,{style:{padding:`10px 12px`,textAlign:`left`,color:`#667085`,fontSize:`9px`,fontWeight:800,borderBottom:`1px solid #eaecf0`},children:`Status`})]})}),(0,f.jsx)(`tbody`,{children:y.assignedClasses.map(e=>(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`td`,{style:{padding:`11px 12px`,borderBottom:`1px solid #eef2f6`,fontWeight:700},children:e.name}),(0,f.jsx)(`td`,{style:{padding:`11px 12px`,borderBottom:`1px solid #eef2f6`},children:e.section}),(0,f.jsx)(`td`,{style:{padding:`11px 12px`,borderBottom:`1px solid #eef2f6`},children:e._count?.students??0}),(0,f.jsx)(`td`,{style:{padding:`11px 12px`,borderBottom:`1px solid #eef2f6`},children:(0,f.jsxs)(`span`,{style:{display:`inline-flex`,padding:`4px 8px`,borderRadius:`999px`,background:e.active?`#ecfdf3`:`#f2f4f7`,color:e.active?`#067647`:`#667085`,fontSize:`9px`,fontWeight:700},children:[`●`,` `,e.active?`Active`:`Inactive`]})})]},e.id))})]})})]}),(0,f.jsx)(`div`,{style:{marginTop:`20px`,paddingTop:`16px`,borderTop:`1px solid #eaecf0`,display:`flex`,justifyContent:`flex-end`},children:(0,f.jsx)(`button`,{onClick:()=>b(null),style:ie,children:`Close`})})]})]})})]})}var R=``,z=`c833b3c2-aed0-4b5b-be65-16fd42b4e843`;function re({authToken:e,students:t}){let[n,r]=(0,l.useState)([]),[i,a]=(0,l.useState)(!1),[o,s]=(0,l.useState)(``),[c,u]=(0,l.useState)(``),[d,p]=(0,l.useState)(`ACTIVE`),[m,h]=(0,l.useState)(`ALL`),[g,_]=(0,l.useState)(!1),[v,y]=(0,l.useState)(`add`),[b,x]=(0,l.useState)(null),[S,C]=(0,l.useState)(null),[w,T]=(0,l.useState)(``),[E,D]=(0,l.useState)({studentId:``,name:``,relation:``,phonePrimary:``,phoneSecondary:``,preferredLanguage:`English`,whatsappEnabled:!0}),O=()=>({Authorization:`Bearer ${e||localStorage.getItem(`authToken`)}`,"Content-Type":`application/json`}),k=async()=>{if(e||localStorage.getItem(`authToken`))try{a(!0),s(``);let e=await fetch(`${R}/api/parents?schoolId=${z}&includeInactive=true`,{headers:O()}),t=await e.json();if(e.status===401){localStorage.removeItem(`authToken`),localStorage.removeItem(`user`),s(`Your session has expired. Please login again.`);return}if(!e.ok){s(t.message||`Failed to load parents`);return}t.success?r(t.parents||[]):s(t.message||`Failed to load parents`)}catch(e){console.error(`Load parents error:`,e),s(`Failed to connect to backend`)}finally{a(!1)}};(0,l.useEffect)(()=>{k()},[e]);let A=(0,l.useMemo)(()=>{let e=c.trim().toLowerCase();return n.filter(t=>{let n=t.student,r=!e||t.name?.toLowerCase().includes(e)||t.relation?.toLowerCase().includes(e)||t.phonePrimary?.toLowerCase().includes(e)||n?.name?.toLowerCase().includes(e)||n?.rollNo?.toLowerCase().includes(e),i=d===`ALL`||d===`ACTIVE`&&t.active||d===`INACTIVE`&&!t.active,a=m===`ALL`||t.studentId===m;return r&&i&&a})},[n,c,d,m]),j=(0,l.useMemo)(()=>{let e=w.trim().toLowerCase();return e?(t||[]).filter(t=>t.name?.toLowerCase().includes(e)||t.rollNo?.toLowerCase().includes(e)):t||[]},[t,w]),M=()=>{y(`add`),x(null),T(``),D({studentId:t?.length>0?t[0].id:``,name:``,relation:``,phonePrimary:``,phoneSecondary:``,preferredLanguage:`English`,whatsappEnabled:!0}),s(``),_(!0)},N=e=>{y(`edit`),x(e),T(``),D({studentId:e.studentId||``,name:e.name||``,relation:e.relation||``,phonePrimary:e.phonePrimary||``,phoneSecondary:e.phoneSecondary||``,preferredLanguage:e.preferredLanguage||`English`,whatsappEnabled:e.whatsappEnabled!==!1}),s(``),_(!0)},P=()=>{_(!1),x(null),T(``)},F=(e,t)=>{D(n=>({...n,[e]:t}))},ee=async e=>{if(e.preventDefault(),!E.studentId||!E.name.trim()||!E.relation.trim()||!E.phonePrimary.trim()){s(`Student, parent name, relation and primary phone are required.`);return}try{a(!0),s(``);let e=v===`edit`,t=e?`${R}/api/parents/${b.id}`:`${R}/api/parents`,n=await fetch(t,{method:e?`PUT`:`POST`,headers:O(),body:JSON.stringify({schoolId:z,studentId:E.studentId,name:E.name.trim(),relation:E.relation.trim(),phonePrimary:E.phonePrimary.trim(),phoneSecondary:E.phoneSecondary.trim()||null,preferredLanguage:E.preferredLanguage,whatsappEnabled:E.whatsappEnabled})}),r=await n.json();if(n.status===401){s(`Your session has expired. Please login again.`);return}if(!n.ok){s(r.message||`Failed to save parent`);return}_(!1),x(null),T(``),s(e?`Parent updated successfully.`:`Parent added successfully.`),await k()}catch(e){console.error(`Save parent error:`,e),s(`Failed to connect to backend`)}finally{a(!1)}},I=async e=>{try{s(``);let t=await fetch(`${R}/api/parents/${e.id}?schoolId=${z}`,{headers:O()}),n=await t.json();if(!t.ok){s(n.message||`Failed to load parent details`);return}n.success&&C(n.parent)}catch(e){console.error(`View parent error:`,e),s(`Failed to connect to backend`)}},te=async e=>{let t=!e.active,n=t?`activate`:`deactivate`;if(window.confirm(`Are you sure you want to ${n} ${e.name}?`))try{a(!0),s(``);let n=await fetch(`${R}/api/parents/${e.id}/status`,{method:`PATCH`,headers:O(),body:JSON.stringify({schoolId:z,active:t})}),r=await n.json();if(!n.ok){s(r.message||`Failed to update parent status`);return}s(t?`Parent activated successfully.`:`Parent deactivated successfully.`),await k()}catch(e){console.error(`Parent status error:`,e),s(`Failed to connect to backend`)}finally{a(!1)}},ne=o.toLowerCase().includes(`success`),L={height:`34px`,padding:`0 11px`,borderRadius:`7px`,fontSize:`12px`,fontWeight:600,cursor:`pointer`};return(0,f.jsxs)(`div`,{style:{width:`100%`,maxWidth:`1400px`,margin:`0 auto`,padding:`24px 20px 40px`,boxSizing:`border-box`,color:`#172033`},children:[(0,f.jsxs)(`div`,{style:{marginBottom:`22px`},children:[(0,f.jsx)(`h2`,{style:{margin:`0 0 6px`,fontSize:`28px`,fontWeight:700},children:`Parent Management`}),(0,f.jsx)(`p`,{style:{margin:0,color:`#667085`,fontSize:`14px`},children:`Manage parents, relationships, contact details and WhatsApp settings.`})]}),(0,f.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(4, minmax(0, 1fr))`,gap:`14px`,marginBottom:`18px`},children:[[`Total Parents`,n.length,`All parent records`],[`Active`,n.filter(e=>e.active).length,`Currently active`],[`Inactive`,n.filter(e=>!e.active).length,`Currently inactive`],[`Showing`,A.length,`Matching current filters`]].map(([e,t,n])=>(0,f.jsxs)(`div`,{style:{background:`#ffffff`,border:`1px solid #e4e7ec`,borderRadius:`12px`,padding:`16px 18px`,boxShadow:`0 2px 8px rgba(16,24,40,0.04)`},children:[(0,f.jsx)(`div`,{style:{fontSize:`12px`,fontWeight:600,color:`#667085`,marginBottom:`7px`},children:e}),(0,f.jsx)(`div`,{style:{fontSize:`25px`,fontWeight:700,lineHeight:1.1},children:t}),(0,f.jsx)(`div`,{style:{marginTop:`6px`,fontSize:`12px`,color:`#98a2b3`},children:n})]},e))}),(0,f.jsxs)(`div`,{style:{background:`#ffffff`,border:`1px solid #e4e7ec`,borderRadius:`12px`,padding:`18px`,marginBottom:`18px`,boxShadow:`0 2px 8px rgba(16,24,40,0.04)`},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,gap:`12px`,marginBottom:`14px`,flexWrap:`wrap`},children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{style:{fontSize:`15px`,fontWeight:700},children:`Find Parents`}),(0,f.jsx)(`div`,{style:{marginTop:`3px`,fontSize:`12px`,color:`#667085`},children:`Search by parent, student, roll number, relation or phone.`})]}),(0,f.jsxs)(`div`,{style:{fontSize:`13px`,color:`#667085`},children:[`Showing`,` `,(0,f.jsx)(`strong`,{style:{color:`#172033`},children:A.length}),` `,`of`,` `,(0,f.jsx)(`strong`,{style:{color:`#172033`},children:n.length}),` `,`parents`]})]}),(0,f.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(260px, 2fr) minmax(180px, 1fr) minmax(160px, 1fr) auto auto`,gap:`10px`,alignItems:`center`},children:[(0,f.jsxs)(`div`,{style:{position:`relative`},children:[(0,f.jsx)(`span`,{style:{position:`absolute`,left:`12px`,top:`50%`,transform:`translateY(-50%)`,color:`#98a2b3`,fontSize:`15px`},children:`🔎`}),(0,f.jsx)(`input`,{type:`text`,placeholder:`Search parent, student or phone...`,value:c,onChange:e=>u(e.target.value),style:{width:`100%`,height:`42px`,boxSizing:`border-box`,border:`1px solid #d0d5dd`,borderRadius:`8px`,padding:`0 12px 0 36px`,fontSize:`14px`,outline:`none`}})]}),(0,f.jsxs)(`select`,{value:m,onChange:e=>h(e.target.value),style:{width:`100%`,height:`42px`,border:`1px solid #d0d5dd`,borderRadius:`8px`,padding:`0 10px`,fontSize:`14px`,color:`#344054`,background:`#ffffff`},children:[(0,f.jsx)(`option`,{value:`ALL`,children:`All Students`}),t?.map(e=>(0,f.jsxs)(`option`,{value:e.id,children:[e.name,` (`,e.rollNo,`)`]},e.id))]}),(0,f.jsxs)(`select`,{value:d,onChange:e=>p(e.target.value),style:{width:`100%`,height:`42px`,border:`1px solid #d0d5dd`,borderRadius:`8px`,padding:`0 10px`,fontSize:`14px`,color:`#344054`,background:`#ffffff`},children:[(0,f.jsx)(`option`,{value:`ACTIVE`,children:`Active Parents`}),(0,f.jsx)(`option`,{value:`INACTIVE`,children:`Inactive Parents`}),(0,f.jsx)(`option`,{value:`ALL`,children:`All Parents`})]}),(0,f.jsx)(`button`,{onClick:M,style:{...L,height:`42px`,padding:`0 15px`,border:`none`,background:`#172033`,color:`#ffffff`,whiteSpace:`nowrap`},children:`+ Add Parent`}),(0,f.jsx)(`button`,{onClick:k,disabled:i,style:{...L,height:`42px`,padding:`0 15px`,border:`1px solid #d0d5dd`,background:i?`#f2f4f7`:`#ffffff`,color:`#344054`,cursor:i?`not-allowed`:`pointer`,whiteSpace:`nowrap`},children:i?`Refreshing...`:`↻ Refresh`})]}),c&&(0,f.jsxs)(`div`,{style:{marginTop:`10px`,fontSize:`12px`,color:`#667085`},children:[`Search:`,` `,(0,f.jsx)(`strong`,{children:c})]})]}),o&&(0,f.jsx)(`div`,{style:{marginBottom:`16px`,padding:`12px 14px`,borderRadius:`8px`,border:`1px solid ${ne?`#a6f4c5`:`#fecdca`}`,background:ne?`#ecfdf3`:`#fef3f2`,color:ne?`#067647`:`#b42318`,fontSize:`14px`,fontWeight:500},children:o}),(0,f.jsx)(`div`,{style:{background:`#ffffff`,border:`1px solid #e4e7ec`,borderRadius:`12px`,overflow:`hidden`,boxShadow:`0 2px 8px rgba(16,24,40,0.04)`},children:i&&n.length===0?(0,f.jsxs)(`div`,{style:{padding:`50px 20px`,textAlign:`center`,color:`#667085`},children:[(0,f.jsx)(`div`,{style:{fontSize:`26px`,marginBottom:`10px`},children:`⏳`}),(0,f.jsx)(`div`,{style:{fontSize:`15px`,fontWeight:600,color:`#344054`},children:`Loading parents...`}),(0,f.jsx)(`div`,{style:{marginTop:`5px`,fontSize:`13px`},children:`Please wait while parent records are loaded.`})]}):A.length===0?(0,f.jsxs)(`div`,{style:{padding:`55px 20px`,textAlign:`center`},children:[(0,f.jsx)(`div`,{style:{fontSize:`32px`,marginBottom:`10px`},children:`👨‍👩‍👧`}),(0,f.jsx)(`div`,{style:{fontSize:`16px`,fontWeight:700,color:`#344054`},children:`No parents found`}),(0,f.jsx)(`div`,{style:{marginTop:`6px`,fontSize:`13px`,color:`#667085`},children:`Try changing the search or filters, or add a new parent.`}),(0,f.jsx)(`button`,{onClick:M,style:{...L,marginTop:`16px`,height:`38px`,padding:`0 14px`,border:`none`,background:`#172033`,color:`#ffffff`},children:`+ Add Parent`})]}):(0,f.jsx)(`div`,{style:{width:`100%`,overflowX:`auto`},children:(0,f.jsxs)(`table`,{style:{width:`100%`,minWidth:`1050px`,borderCollapse:`collapse`,fontSize:`13px`},children:[(0,f.jsx)(`thead`,{children:(0,f.jsx)(`tr`,{style:{background:`#f8fafc`,borderBottom:`1px solid #e4e7ec`},children:[`Parent`,`Student`,`Class`,`Relation`,`Primary Phone`,`Language`,`WhatsApp`,`Status`,`Actions`].map(e=>(0,f.jsx)(`th`,{style:{padding:`13px 14px`,textAlign:`left`,color:`#475467`,fontSize:`12px`,fontWeight:700,whiteSpace:`nowrap`},children:e},e))})}),(0,f.jsx)(`tbody`,{children:A.map(e=>(0,f.jsxs)(`tr`,{style:{borderBottom:`1px solid #eef2f6`},children:[(0,f.jsx)(`td`,{style:{padding:`14px`,fontWeight:600,color:`#172033`,whiteSpace:`nowrap`},children:e.name||`-`}),(0,f.jsxs)(`td`,{style:{padding:`14px`,color:`#344054`,whiteSpace:`nowrap`},children:[(0,f.jsx)(`div`,{style:{fontWeight:600},children:e.student?.name||`-`}),e.student?.rollNo&&(0,f.jsxs)(`div`,{style:{marginTop:`3px`,fontSize:`11px`,color:`#98a2b3`},children:[`Roll`,` `,e.student.rollNo]})]}),(0,f.jsxs)(`td`,{style:{padding:`14px`,color:`#475467`,whiteSpace:`nowrap`},children:[e.student?.class?.name||`-`,` - `,e.student?.class?.section||`-`]}),(0,f.jsx)(`td`,{style:{padding:`14px`,color:`#475467`,whiteSpace:`nowrap`},children:e.relation||`-`}),(0,f.jsx)(`td`,{style:{padding:`14px`,color:`#344054`,whiteSpace:`nowrap`},children:e.phonePrimary||`-`}),(0,f.jsx)(`td`,{style:{padding:`14px`,color:`#475467`,whiteSpace:`nowrap`},children:e.preferredLanguage||`-`}),(0,f.jsx)(`td`,{style:{padding:`14px`,whiteSpace:`nowrap`},children:(0,f.jsx)(`span`,{style:{display:`inline-flex`,alignItems:`center`,padding:`4px 9px`,borderRadius:`999px`,background:e.whatsappEnabled?`#ecfdf3`:`#f2f4f7`,color:e.whatsappEnabled?`#067647`:`#667085`,fontSize:`11px`,fontWeight:700},children:e.whatsappEnabled?`✓ Enabled`:`Disabled`})}),(0,f.jsx)(`td`,{style:{padding:`14px`,whiteSpace:`nowrap`},children:(0,f.jsx)(`span`,{style:{display:`inline-flex`,alignItems:`center`,padding:`4px 9px`,borderRadius:`999px`,background:e.active?`#ecfdf3`:`#fef3f2`,color:e.active?`#067647`:`#b42318`,fontSize:`11px`,fontWeight:700},children:e.active?`● Active`:`● Inactive`})}),(0,f.jsx)(`td`,{style:{padding:`14px`,whiteSpace:`nowrap`},children:(0,f.jsxs)(`div`,{style:{display:`flex`,gap:`6px`,alignItems:`center`},children:[(0,f.jsx)(`button`,{onClick:()=>I(e),style:{...L,border:`1px solid #d0d5dd`,background:`#ffffff`,color:`#344054`},children:`View`}),(0,f.jsx)(`button`,{onClick:()=>N(e),style:{...L,border:`1px solid #d0d5dd`,background:`#ffffff`,color:`#344054`},children:`Edit`}),(0,f.jsx)(`button`,{onClick:()=>te(e),style:{...L,border:e.active?`1px solid #fecdca`:`1px solid #a6f4c5`,background:e.active?`#fff6f5`:`#f6fef9`,color:e.active?`#b42318`:`#067647`},children:e.active?`Deactivate`:`Activate`})]})})]},e.id))})]})})}),g&&(0,f.jsx)(`div`,{style:{position:`fixed`,top:0,left:0,right:0,bottom:0,backgroundColor:`rgba(0,0,0,0.5)`,display:`flex`,alignItems:`center`,justifyContent:`center`,zIndex:1e3},children:(0,f.jsxs)(`div`,{style:{background:`white`,padding:`25px`,width:`500px`,maxWidth:`90%`,maxHeight:`90vh`,overflowY:`auto`},children:[(0,f.jsx)(`h2`,{children:v===`edit`?`Edit Parent`:`Add Parent`}),(0,f.jsxs)(`form`,{onSubmit:ee,children:[(0,f.jsx)(`label`,{children:`Search Student`}),(0,f.jsx)(`br`,{}),(0,f.jsx)(`input`,{type:`text`,placeholder:`Search student name or roll number`,value:w,onChange:e=>T(e.target.value),style:{width:`100%`}}),(0,f.jsx)(`br`,{}),(0,f.jsx)(`br`,{}),(0,f.jsx)(`label`,{children:`Student`}),(0,f.jsx)(`br`,{}),(0,f.jsxs)(`select`,{value:E.studentId,onChange:e=>F(`studentId`,e.target.value),style:{width:`100%`},children:[(0,f.jsx)(`option`,{value:``,children:`Select Student`}),j.map(e=>(0,f.jsxs)(`option`,{value:e.id,children:[e.name,` - Roll `,e.rollNo,` - `,e.class?.name||``,` - `,e.class?.section||``]},e.id))]}),(0,f.jsxs)(`p`,{style:{fontSize:`13px`,color:`#666`},children:[`Showing`,` `,j.length,` `,`matching students`]}),(0,f.jsx)(`br`,{}),(0,f.jsx)(`label`,{children:`Parent Name`}),(0,f.jsx)(`br`,{}),(0,f.jsx)(`input`,{type:`text`,value:E.name,placeholder:`Enter parent name`,onChange:e=>F(`name`,e.target.value),style:{width:`100%`}}),(0,f.jsx)(`br`,{}),(0,f.jsx)(`br`,{}),(0,f.jsx)(`label`,{children:`Relation`}),(0,f.jsx)(`br`,{}),(0,f.jsxs)(`select`,{value:E.relation,onChange:e=>F(`relation`,e.target.value),style:{width:`100%`},children:[(0,f.jsx)(`option`,{value:``,children:`Select Relation`}),(0,f.jsx)(`option`,{value:`Father`,children:`Father`}),(0,f.jsx)(`option`,{value:`Mother`,children:`Mother`}),(0,f.jsx)(`option`,{value:`Guardian`,children:`Guardian`}),(0,f.jsx)(`option`,{value:`Grandfather`,children:`Grandfather`}),(0,f.jsx)(`option`,{value:`Grandmother`,children:`Grandmother`}),(0,f.jsx)(`option`,{value:`Other`,children:`Other`})]}),(0,f.jsx)(`br`,{}),(0,f.jsx)(`br`,{}),(0,f.jsx)(`label`,{children:`Primary Phone`}),(0,f.jsx)(`br`,{}),(0,f.jsx)(`input`,{type:`tel`,value:E.phonePrimary,placeholder:`Enter primary phone`,onChange:e=>F(`phonePrimary`,e.target.value),style:{width:`100%`}}),(0,f.jsx)(`br`,{}),(0,f.jsx)(`br`,{}),(0,f.jsx)(`label`,{children:`Secondary Phone`}),(0,f.jsx)(`br`,{}),(0,f.jsx)(`input`,{type:`tel`,value:E.phoneSecondary,placeholder:`Optional`,onChange:e=>F(`phoneSecondary`,e.target.value),style:{width:`100%`}}),(0,f.jsx)(`br`,{}),(0,f.jsx)(`br`,{}),(0,f.jsx)(`label`,{children:`Preferred Language`}),(0,f.jsx)(`br`,{}),(0,f.jsxs)(`select`,{value:E.preferredLanguage,onChange:e=>F(`preferredLanguage`,e.target.value),style:{width:`100%`},children:[(0,f.jsx)(`option`,{value:`English`,children:`English`}),(0,f.jsx)(`option`,{value:`Telugu`,children:`Telugu`}),(0,f.jsx)(`option`,{value:`Hindi`,children:`Hindi`})]}),(0,f.jsx)(`br`,{}),(0,f.jsx)(`br`,{}),(0,f.jsxs)(`label`,{children:[(0,f.jsx)(`input`,{type:`checkbox`,checked:E.whatsappEnabled,onChange:e=>F(`whatsappEnabled`,e.target.checked)}),` `,`WhatsApp Enabled`]}),(0,f.jsx)(`br`,{}),(0,f.jsx)(`br`,{}),(0,f.jsx)(`button`,{type:`submit`,disabled:i,children:i?`Saving...`:v===`edit`?`Update Parent`:`Add Parent`}),` `,(0,f.jsx)(`button`,{type:`button`,onClick:P,children:`Cancel`})]})]})}),S&&(0,f.jsx)(`div`,{style:{position:`fixed`,top:0,left:0,right:0,bottom:0,backgroundColor:`rgba(0,0,0,0.5)`,display:`flex`,alignItems:`center`,justifyContent:`center`,zIndex:1e3},children:(0,f.jsxs)(`div`,{style:{background:`white`,padding:`25px`,width:`500px`,maxWidth:`90%`},children:[(0,f.jsx)(`h2`,{children:`Parent Details`}),(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`strong`,{children:`Parent Name:`}),` `,S.name]}),(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`strong`,{children:`Relation:`}),` `,S.relation]}),(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`strong`,{children:`Primary Phone:`}),` `,S.phonePrimary||`-`]}),(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`strong`,{children:`Secondary Phone:`}),` `,S.phoneSecondary||`-`]}),(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`strong`,{children:`Preferred Language:`}),` `,S.preferredLanguage||`-`]}),(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`strong`,{children:`WhatsApp:`}),` `,S.whatsappEnabled?`Enabled`:`Disabled`]}),(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`strong`,{children:`Status:`}),` `,S.active?`Active`:`Inactive`]}),(0,f.jsx)(`hr`,{}),(0,f.jsx)(`h3`,{children:`Student Details`}),(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`strong`,{children:`Name:`}),` `,S.student?.name||`-`]}),(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`strong`,{children:`Roll No:`}),` `,S.student?.rollNo||`-`]}),(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`strong`,{children:`Class:`}),` `,S.student?.class?.name||`-`,` - `,S.student?.class?.section||`-`]}),(0,f.jsx)(`br`,{}),(0,f.jsx)(`button`,{onClick:()=>C(null),children:`Close`})]})})]})}var ie=``,ae=`c833b3c2-aed0-4b5b-be65-16fd42b4e843`;function oe({authToken:e,teachers:t}){let[n,r]=(0,l.useState)([]),[i,a]=(0,l.useState)(!1),[o,s]=(0,l.useState)(``),[c,u]=(0,l.useState)(``),[d,p]=(0,l.useState)(`ACTIVE`),[m,h]=(0,l.useState)(!1),[g,_]=(0,l.useState)(`add`),[v,y]=(0,l.useState)(null),[b,x]=(0,l.useState)(null),[S,C]=(0,l.useState)({name:``,section:``,classTeacherId:``}),w=()=>({Authorization:`Bearer ${e||localStorage.getItem(`authToken`)}`,"Content-Type":`application/json`}),T=async()=>{if(e||localStorage.getItem(`authToken`))try{a(!0),s(``);let e=await fetch(`${ie}/api/classes?schoolId=${ae}&includeInactive=true`,{headers:w()}),t=await e.json();if(e.status===401){localStorage.removeItem(`authToken`),localStorage.removeItem(`user`),s(`Your session has expired. Please login again.`);return}if(!e.ok){s(t.message||`Failed to load classes.`);return}t.success?r(t.classes||[]):s(t.message||`Failed to load classes.`)}catch(e){console.error(`Load classes error:`,e),s(`Failed to connect to backend.`)}finally{a(!1)}};(0,l.useEffect)(()=>{T()},[e]);let E=(0,l.useMemo)(()=>{let e=c.trim().toLowerCase();return n.filter(t=>{let n=t.classTeacher,r=!e||t.name?.toLowerCase().includes(e)||t.section?.toLowerCase().includes(e)||n?.name?.toLowerCase().includes(e),i=d===`ALL`||d===`ACTIVE`&&t.active||d===`INACTIVE`&&!t.active;return r&&i})},[n,c,d]),D=n.length,O=n.filter(e=>e.active).length,k=n.filter(e=>!e.active).length,A=E.length,j=n.reduce((e,t)=>e+(t._count?.students??0),0);n.filter(e=>e.classTeacher).length;let M=()=>{_(`add`),y(null),C({name:``,section:``,classTeacherId:``}),s(``),h(!0)},N=e=>{_(`edit`),y(e),C({name:e.name||``,section:e.section||``,classTeacherId:e.classTeacher?.id||``}),s(``),h(!0)},P=()=>{h(!1),y(null),C({name:``,section:``,classTeacherId:``})},F=(e,t)=>{C(n=>({...n,[e]:t}))},ee=async e=>{if(e.preventDefault(),!S.name.trim()||!S.section.trim()){s(`Class name and section are required.`);return}try{a(!0),s(``);let e=g===`edit`,t=e?`${ie}/api/classes/${v.id}`:`${ie}/api/classes`,n=await fetch(t,{method:e?`PUT`:`POST`,headers:w(),body:JSON.stringify({schoolId:ae,name:S.name.trim(),section:S.section.trim(),classTeacherId:S.classTeacherId||null})}),r=await n.json();if(n.status===401){s(`Your session has expired. Please login again.`);return}if(!n.ok){s(r.message||`Failed to save class.`);return}P(),s(e?`Class updated successfully.`:`Class added successfully.`),await T()}catch(e){console.error(`Save class error:`,e),s(`Failed to connect to backend.`)}finally{a(!1)}},I=async e=>{try{s(``);let t=await fetch(`${ie}/api/classes/${e.id}?schoolId=${ae}`,{headers:w()}),n=await t.json();if(!t.ok){s(n.message||`Failed to load class details.`);return}n.success&&x(n.class)}catch(e){console.error(`View class error:`,e),s(`Failed to connect to backend.`)}},te=async e=>{let t=!e.active,n=t?`activate`:`deactivate`;if(window.confirm(`Are you sure you want to ${n} Class ${e.name}-${e.section}?`))try{a(!0),s(``);let n=await fetch(`${ie}/api/classes/${e.id}/status`,{method:`PATCH`,headers:w(),body:JSON.stringify({schoolId:ae,active:t})}),r=await n.json();if(!n.ok){s(r.message||`Failed to update class status.`);return}s(t?`Class activated successfully.`:`Class deactivated successfully.`),await T()}catch(e){console.error(`Class status error:`,e),s(`Failed to connect to backend.`)}finally{a(!1)}},ne=()=>{u(``),p(`ACTIVE`)},L={background:`#ffffff`,border:`1px solid #e4e7ec`,borderRadius:`14px`,boxShadow:`0 4px 14px rgba(16,24,40,0.04)`},R={width:`100%`,height:`40px`,boxSizing:`border-box`,border:`1px solid #d0d5dd`,borderRadius:`8px`,padding:`0 12px`,background:`#ffffff`,color:`#344054`,fontSize:`13px`,outline:`none`},z={height:`38px`,padding:`0 15px`,border:`none`,borderRadius:`8px`,background:`#5146e5`,color:`#ffffff`,fontSize:`12px`,fontWeight:700,cursor:`pointer`,whiteSpace:`nowrap`},re={height:`38px`,padding:`0 14px`,border:`1px solid #d0d5dd`,borderRadius:`8px`,background:`#ffffff`,color:`#344054`,fontSize:`12px`,fontWeight:600,cursor:`pointer`,whiteSpace:`nowrap`},oe={height:`30px`,padding:`0 9px`,border:`1px solid #d0d5dd`,borderRadius:`6px`,background:`#ffffff`,color:`#344054`,fontSize:`10px`,fontWeight:700,cursor:`pointer`,whiteSpace:`nowrap`};return(0,f.jsxs)(`div`,{style:{minHeight:`100%`,background:`#f5f7fb`,padding:`28px 36px 45px`,boxSizing:`border-box`,color:`#101828`},children:[(0,f.jsxs)(`div`,{style:{marginBottom:`26px`},children:[(0,f.jsxs)(`div`,{style:{fontSize:`11px`,color:`#667085`,marginBottom:`10px`},children:[`Dashboard`,` / `,(0,f.jsx)(`span`,{style:{color:`#5146e5`},children:`Class Management`})]}),(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`flex-end`,justifyContent:`space-between`,gap:`20px`},children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h1`,{style:{margin:`0 0 5px`,fontSize:`28px`,lineHeight:`34px`,fontWeight:800,letterSpacing:`-0.5px`},children:`Class Management`}),(0,f.jsx)(`p`,{style:{margin:0,color:`#667085`,fontSize:`13px`},children:`Manage classes, sections, class teachers and student records.`})]}),(0,f.jsxs)(`button`,{onClick:T,disabled:i,style:{...re,minWidth:`92px`},children:[`↻`,` `,i?`Loading`:`Refresh`]})]})]}),(0,f.jsxs)(`div`,{style:{...L,padding:`20px`,marginBottom:`26px`},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`flex-start`,gap:`20px`,marginBottom:`18px`},children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h3`,{style:{margin:`0 0 5px`,fontSize:`15px`,fontWeight:700},children:`Class Filters`}),(0,f.jsx)(`p`,{style:{margin:0,color:`#667085`,fontSize:`11px`},children:`Search and filter class records.`})]}),(0,f.jsx)(`div`,{style:{width:`34px`,height:`34px`,borderRadius:`9px`,background:`#eef2ff`,color:`#5146e5`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`17px`},children:`☰`})]}),(0,f.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`2fr 1fr`,gap:`14px`},children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`label`,{style:{display:`block`,marginBottom:`7px`,fontSize:`11px`,fontWeight:700,color:`#344054`},children:`Search Class`}),(0,f.jsx)(`input`,{type:`text`,value:c,onChange:e=>u(e.target.value),placeholder:`Search class, section or class teacher...`,style:R})]}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`label`,{style:{display:`block`,marginBottom:`7px`,fontSize:`11px`,fontWeight:700,color:`#344054`},children:`Class Status`}),(0,f.jsxs)(`select`,{value:d,onChange:e=>p(e.target.value),style:R,children:[(0,f.jsx)(`option`,{value:`ACTIVE`,children:`Active Classes`}),(0,f.jsx)(`option`,{value:`INACTIVE`,children:`Inactive Classes`}),(0,f.jsx)(`option`,{value:`ALL`,children:`All Classes`})]})]})]}),(0,f.jsxs)(`div`,{style:{display:`flex`,justifyContent:`flex-end`,gap:`9px`,marginTop:`16px`},children:[(0,f.jsx)(`button`,{onClick:ne,style:re,children:`↻ Reset Filters`}),(0,f.jsx)(`button`,{onClick:()=>u(c.trim()),style:z,children:`✓ Apply Filters`}),(0,f.jsx)(`button`,{onClick:M,style:{...z,background:`#101828`},children:`+ Add Class`})]})]}),(0,f.jsxs)(`div`,{style:{textAlign:`center`,marginBottom:`15px`},children:[(0,f.jsx)(`h2`,{style:{margin:`0 0 5px`,fontSize:`18px`,fontWeight:800},children:`Class Overview`}),(0,f.jsx)(`p`,{style:{margin:0,color:`#667085`,fontSize:`11px`},children:`Summary of the currently loaded classes.`})]}),(0,f.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(5, 1fr)`,gap:`14px`,marginBottom:`25px`},children:[(0,f.jsxs)(`div`,{style:{...L,borderTop:`3px solid #6366f1`,padding:`15px`},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,f.jsx)(`div`,{style:{width:`36px`,height:`36px`,borderRadius:`10px`,background:`#eef2ff`,color:`#5146e5`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`16px`},children:`▦`}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,fontWeight:700,color:`#667085`,textTransform:`uppercase`},children:`Total Classes`}),(0,f.jsx)(`div`,{style:{marginTop:`3px`,fontSize:`21px`,fontWeight:800},children:D})]})]}),(0,f.jsx)(`div`,{style:{marginTop:`9px`,fontSize:`10px`,color:`#98a2b3`},children:`All class records`})]}),(0,f.jsxs)(`div`,{style:{...L,borderTop:`3px solid #10b981`,padding:`15px`},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,f.jsx)(`div`,{style:{width:`36px`,height:`36px`,borderRadius:`10px`,background:`#ecfdf3`,color:`#059669`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`18px`},children:`✓`}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,fontWeight:700,color:`#667085`,textTransform:`uppercase`},children:`Active`}),(0,f.jsx)(`div`,{style:{marginTop:`3px`,fontSize:`21px`,fontWeight:800},children:O})]})]}),(0,f.jsx)(`div`,{style:{marginTop:`9px`,fontSize:`10px`,color:`#98a2b3`},children:`Currently active`})]}),(0,f.jsxs)(`div`,{style:{...L,borderTop:`3px solid #ef4444`,padding:`15px`},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,f.jsx)(`div`,{style:{width:`36px`,height:`36px`,borderRadius:`10px`,background:`#fef2f2`,color:`#dc2626`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`18px`},children:`!`}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,fontWeight:700,color:`#667085`,textTransform:`uppercase`},children:`Inactive`}),(0,f.jsx)(`div`,{style:{marginTop:`3px`,fontSize:`21px`,fontWeight:800},children:k})]})]}),(0,f.jsx)(`div`,{style:{marginTop:`9px`,fontSize:`10px`,color:`#98a2b3`},children:`Currently inactive`})]}),(0,f.jsxs)(`div`,{style:{...L,borderTop:`3px solid #0ea5e9`,padding:`15px`},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,f.jsx)(`div`,{style:{width:`36px`,height:`36px`,borderRadius:`10px`,background:`#eff6ff`,color:`#0284c7`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`17px`},children:`#`}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,fontWeight:700,color:`#667085`,textTransform:`uppercase`},children:`Students`}),(0,f.jsx)(`div`,{style:{marginTop:`3px`,fontSize:`21px`,fontWeight:800},children:j})]})]}),(0,f.jsx)(`div`,{style:{marginTop:`9px`,fontSize:`10px`,color:`#98a2b3`},children:`Across all classes`})]}),(0,f.jsxs)(`div`,{style:{...L,borderTop:`3px solid #f59e0b`,padding:`15px`},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,f.jsx)(`div`,{style:{width:`36px`,height:`36px`,borderRadius:`10px`,background:`#fffbeb`,color:`#d97706`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`17px`},children:`%`}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,fontWeight:700,color:`#667085`,textTransform:`uppercase`},children:`Showing`}),(0,f.jsx)(`div`,{style:{marginTop:`3px`,fontSize:`21px`,fontWeight:800},children:A})]})]}),(0,f.jsx)(`div`,{style:{marginTop:`9px`,fontSize:`10px`,color:`#98a2b3`},children:`Matching filters`})]})]}),o&&(0,f.jsx)(`div`,{style:{...L,marginBottom:`18px`,padding:`12px 15px`,background:o.toLowerCase().includes(`success`)?`#ecfdf3`:`#fef3f2`,borderColor:o.toLowerCase().includes(`success`)?`#a6f4c5`:`#fecdca`,color:o.toLowerCase().includes(`success`)?`#067647`:`#b42318`,fontSize:`12px`},children:o}),(0,f.jsxs)(`div`,{style:{...L,overflow:`hidden`},children:[(0,f.jsxs)(`div`,{style:{padding:`19px 20px`,display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`15px`},children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h3`,{style:{margin:`0 0 4px`,fontSize:`15px`,fontWeight:800},children:`Class Records`}),(0,f.jsx)(`p`,{style:{margin:0,fontSize:`11px`,color:`#667085`},children:`Detailed class, teacher and student information.`})]}),(0,f.jsxs)(`div`,{style:{padding:`7px 12px`,borderRadius:`999px`,background:`#f2f4f7`,color:`#475467`,fontSize:`11px`,fontWeight:700,whiteSpace:`nowrap`},children:[E.length,` `,`Records`]})]}),i&&n.length===0?(0,f.jsxs)(`div`,{style:{padding:`65px 20px`,textAlign:`center`,borderTop:`1px solid #eaecf0`},children:[(0,f.jsx)(`div`,{style:{fontSize:`28px`,marginBottom:`10px`},children:`⏳`}),(0,f.jsx)(`div`,{style:{fontSize:`14px`,fontWeight:700},children:`Loading class records...`}),(0,f.jsx)(`div`,{style:{marginTop:`5px`,color:`#667085`,fontSize:`11px`},children:`Please wait.`})]}):E.length===0?(0,f.jsxs)(`div`,{style:{padding:`65px 20px`,textAlign:`center`,borderTop:`1px solid #eaecf0`},children:[(0,f.jsx)(`div`,{style:{fontSize:`32px`,marginBottom:`10px`},children:`🏫`}),(0,f.jsx)(`div`,{style:{fontSize:`15px`,fontWeight:700},children:`No classes found`}),(0,f.jsx)(`div`,{style:{marginTop:`6px`,color:`#667085`,fontSize:`11px`},children:`Try changing your filters or add a new class.`}),(0,f.jsx)(`div`,{style:{marginTop:`15px`},children:(0,f.jsx)(`button`,{onClick:M,style:z,children:`+ Add Class`})})]}):(0,f.jsx)(`div`,{style:{width:`100%`,overflowX:`auto`,borderTop:`1px solid #eaecf0`},children:(0,f.jsxs)(`table`,{style:{width:`100%`,minWidth:`1050px`,borderCollapse:`collapse`,fontSize:`12px`},children:[(0,f.jsx)(`thead`,{children:(0,f.jsx)(`tr`,{style:{background:`#f8fafc`},children:[`Class`,`Section`,`Class Teacher`,`Students`,`Status`,`Actions`].map(e=>(0,f.jsx)(`th`,{style:{padding:`12px 13px`,textAlign:`left`,borderBottom:`1px solid #e4e7ec`,color:`#667085`,fontSize:`10px`,fontWeight:800,textTransform:`uppercase`,letterSpacing:`0.3px`,whiteSpace:`nowrap`},children:e},e))})}),(0,f.jsx)(`tbody`,{children:E.map(e=>(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`td`,{style:{padding:`14px 13px`,borderBottom:`1px solid #eef2f6`,whiteSpace:`nowrap`},children:(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,f.jsx)(`div`,{style:{width:`34px`,height:`34px`,borderRadius:`9px`,background:`#eef2ff`,color:`#5146e5`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontWeight:800,fontSize:`13px`},children:(e.name||`C`).charAt(0).toUpperCase()}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{style:{fontWeight:700,color:`#172033`},children:e.name}),(0,f.jsx)(`div`,{style:{marginTop:`3px`,fontSize:`10px`,color:`#98a2b3`},children:`Class`})]})]})}),(0,f.jsx)(`td`,{style:{padding:`14px 13px`,borderBottom:`1px solid #eef2f6`,whiteSpace:`nowrap`},children:(0,f.jsx)(`span`,{style:{display:`inline-flex`,padding:`5px 9px`,borderRadius:`999px`,background:`#f2f4f7`,color:`#475467`,fontSize:`10px`,fontWeight:700},children:e.section})}),(0,f.jsx)(`td`,{style:{padding:`14px 13px`,borderBottom:`1px solid #eef2f6`,whiteSpace:`nowrap`},children:e.classTeacher?(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{style:{fontWeight:600,color:`#344054`},children:e.classTeacher.name}),e.classTeacher.email&&(0,f.jsx)(`div`,{style:{marginTop:`3px`,fontSize:`10px`,color:`#98a2b3`},children:e.classTeacher.email})]}):(0,f.jsx)(`span`,{style:{display:`inline-flex`,padding:`5px 9px`,borderRadius:`999px`,background:`#fff7ed`,color:`#c2410c`,fontSize:`10px`,fontWeight:700},children:`Not Assigned`})}),(0,f.jsx)(`td`,{style:{padding:`14px 13px`,borderBottom:`1px solid #eef2f6`,whiteSpace:`nowrap`},children:(0,f.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:`5px`,padding:`5px 9px`,borderRadius:`999px`,background:`#eff6ff`,color:`#0369a1`,fontSize:`10px`,fontWeight:700},children:[`👥`,` `,e._count?.students??0]})}),(0,f.jsx)(`td`,{style:{padding:`14px 13px`,borderBottom:`1px solid #eef2f6`,whiteSpace:`nowrap`},children:(0,f.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:`4px`,padding:`5px 9px`,borderRadius:`999px`,background:e.active?`#ecfdf3`:`#fef2f2`,color:e.active?`#067647`:`#b42318`,fontSize:`10px`,fontWeight:700},children:[`●`,` `,e.active?`Active`:`Inactive`]})}),(0,f.jsx)(`td`,{style:{padding:`14px 13px`,borderBottom:`1px solid #eef2f6`,whiteSpace:`nowrap`},children:(0,f.jsxs)(`div`,{style:{display:`flex`,gap:`6px`},children:[(0,f.jsx)(`button`,{onClick:()=>I(e),style:oe,children:`View`}),(0,f.jsx)(`button`,{onClick:()=>N(e),style:oe,children:`Edit`}),(0,f.jsx)(`button`,{onClick:()=>te(e),style:{...oe,border:e.active?`1px solid #fecdca`:`1px solid #a6f4c5`,background:e.active?`#fff5f5`:`#f0fdf4`,color:e.active?`#b42318`:`#067647`},children:e.active?`Deactivate`:`Activate`})]})})]},e.id))})]})})]}),m&&(0,f.jsx)(`div`,{style:{position:`fixed`,inset:0,background:`rgba(15,23,42,0.58)`,backdropFilter:`blur(3px)`,display:`flex`,alignItems:`center`,justifyContent:`center`,padding:`20px`,zIndex:1e3},onMouseDown:e=>{e.target===e.currentTarget&&P()},children:(0,f.jsxs)(`div`,{style:{width:`100%`,maxWidth:`620px`,background:`#ffffff`,borderRadius:`16px`,boxShadow:`0 24px 70px rgba(15,23,42,0.25)`,overflow:`hidden`,maxHeight:`92vh`,display:`flex`,flexDirection:`column`},children:[(0,f.jsxs)(`div`,{style:{padding:`20px 24px`,borderBottom:`1px solid #eaecf0`,display:`flex`,justifyContent:`space-between`,alignItems:`center`},children:[(0,f.jsxs)(`div`,{children:[(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,f.jsx)(`div`,{style:{width:`38px`,height:`38px`,borderRadius:`10px`,background:`#eef2ff`,color:`#5146e5`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`18px`},children:`🏫`}),(0,f.jsx)(`h2`,{style:{margin:0,fontSize:`20px`,fontWeight:800},children:g===`edit`?`Edit Class`:`Add Class`})]}),(0,f.jsx)(`p`,{style:{margin:`7px 0 0 48px`,fontSize:`12px`,color:`#667085`},children:g===`edit`?`Update class, section and teacher assignment.`:`Create a class and optionally assign a class teacher.`})]}),(0,f.jsx)(`button`,{type:`button`,onClick:P,disabled:i,style:{width:`36px`,height:`36px`,border:`1px solid #e4e7ec`,borderRadius:`8px`,background:`#ffffff`,color:`#667085`,fontSize:`22px`,cursor:`pointer`},children:`×`})]}),(0,f.jsx)(`div`,{style:{padding:`24px`,overflowY:`auto`},children:(0,f.jsxs)(`form`,{onSubmit:ee,children:[(0,f.jsxs)(`div`,{style:{marginBottom:`22px`},children:[(0,f.jsx)(`h3`,{style:{margin:`0 0 5px`,fontSize:`15px`,fontWeight:800},children:`Class Information`}),(0,f.jsx)(`p`,{style:{margin:0,color:`#667085`,fontSize:`11px`},children:`Enter the basic class details below.`})]}),(0,f.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2,minmax(0,1fr))`,gap:`18px`},children:[(0,f.jsxs)(`div`,{children:[(0,f.jsxs)(`label`,{style:{display:`block`,marginBottom:`7px`,fontSize:`12px`,fontWeight:700,color:`#344054`},children:[`Class Name`,` `,(0,f.jsx)(`span`,{style:{color:`#d92d20`},children:`*`})]}),(0,f.jsx)(`input`,{type:`text`,value:S.name,onChange:e=>F(`name`,e.target.value),placeholder:`Example: Class 10`,style:R})]}),(0,f.jsxs)(`div`,{children:[(0,f.jsxs)(`label`,{style:{display:`block`,marginBottom:`7px`,fontSize:`12px`,fontWeight:700,color:`#344054`},children:[`Section`,` `,(0,f.jsx)(`span`,{style:{color:`#d92d20`},children:`*`})]}),(0,f.jsx)(`input`,{type:`text`,value:S.section,onChange:e=>F(`section`,e.target.value),placeholder:`Example: A`,style:R})]}),(0,f.jsxs)(`div`,{style:{gridColumn:`1 / -1`},children:[(0,f.jsx)(`label`,{style:{display:`block`,marginBottom:`7px`,fontSize:`12px`,fontWeight:700,color:`#344054`},children:`Class Teacher`}),(0,f.jsxs)(`select`,{value:S.classTeacherId,onChange:e=>F(`classTeacherId`,e.target.value),style:R,children:[(0,f.jsx)(`option`,{value:``,children:`No Teacher Assigned`}),(t||[]).filter(e=>e.active!==!1).map(e=>(0,f.jsxs)(`option`,{value:e.id,children:[e.name,e.email?` - ${e.email}`:``]},e.id))]}),(0,f.jsx)(`div`,{style:{marginTop:`6px`,fontSize:`10px`,color:`#98a2b3`},children:`You can leave this empty and assign a teacher later.`})]})]}),o&&(0,f.jsx)(`div`,{style:{marginTop:`20px`,padding:`10px 12px`,borderRadius:`8px`,background:`#fef3f2`,border:`1px solid #fecdca`,color:`#b42318`,fontSize:`12px`},children:o}),(0,f.jsxs)(`div`,{style:{marginTop:`25px`,paddingTop:`17px`,borderTop:`1px solid #eaecf0`,display:`flex`,justifyContent:`flex-end`,gap:`9px`},children:[(0,f.jsx)(`button`,{type:`button`,onClick:P,disabled:i,style:re,children:`Cancel`}),(0,f.jsx)(`button`,{type:`submit`,disabled:i,style:{...z,background:i?`#98a2b3`:`#5146e5`},children:i?`Saving...`:g===`edit`?`Update Class`:`Add Class`})]})]})})]})}),b&&(0,f.jsx)(`div`,{style:{position:`fixed`,inset:0,background:`rgba(15,23,42,0.58)`,backdropFilter:`blur(3px)`,display:`flex`,alignItems:`center`,justifyContent:`center`,padding:`20px`,zIndex:1e3},onMouseDown:e=>{e.target===e.currentTarget&&x(null)},children:(0,f.jsxs)(`div`,{style:{width:`100%`,maxWidth:`820px`,maxHeight:`92vh`,background:`#ffffff`,borderRadius:`16px`,boxShadow:`0 24px 70px rgba(15,23,42,0.25)`,overflow:`hidden`,display:`flex`,flexDirection:`column`},children:[(0,f.jsxs)(`div`,{style:{padding:`20px 24px`,borderBottom:`1px solid #eaecf0`,display:`flex`,alignItems:`center`,justifyContent:`space-between`},children:[(0,f.jsx)(`div`,{children:(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,f.jsx)(`div`,{style:{width:`40px`,height:`40px`,borderRadius:`10px`,background:`#eef2ff`,color:`#5146e5`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontWeight:800,fontSize:`16px`},children:(b.name||`C`).charAt(0).toUpperCase()}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h2`,{style:{margin:0,fontSize:`20px`,fontWeight:800},children:`Class Details`}),(0,f.jsx)(`p`,{style:{margin:`4px 0 0`,fontSize:`11px`,color:`#667085`},children:`Complete class, teacher and student information.`})]})]})}),(0,f.jsx)(`button`,{onClick:()=>x(null),style:{width:`36px`,height:`36px`,border:`1px solid #e4e7ec`,borderRadius:`8px`,background:`#ffffff`,color:`#667085`,fontSize:`22px`,cursor:`pointer`},children:`×`})]}),(0,f.jsxs)(`div`,{style:{padding:`24px`,overflowY:`auto`},children:[(0,f.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(3,minmax(0,1fr))`,gap:`12px`,marginBottom:`22px`},children:[(0,f.jsxs)(`div`,{style:{padding:`14px`,border:`1px solid #eaecf0`,borderRadius:`9px`},children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,color:`#667085`,fontWeight:800},children:`CLASS`}),(0,f.jsx)(`div`,{style:{marginTop:`6px`,fontSize:`14px`,fontWeight:700},children:b.name})]}),(0,f.jsxs)(`div`,{style:{padding:`14px`,border:`1px solid #eaecf0`,borderRadius:`9px`},children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,color:`#667085`,fontWeight:800},children:`SECTION`}),(0,f.jsx)(`div`,{style:{marginTop:`6px`,fontSize:`14px`,fontWeight:700},children:b.section})]}),(0,f.jsxs)(`div`,{style:{padding:`14px`,border:`1px solid #eaecf0`,borderRadius:`9px`},children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,color:`#667085`,fontWeight:800},children:`TOTAL STUDENTS`}),(0,f.jsx)(`div`,{style:{marginTop:`6px`,fontSize:`14px`,fontWeight:700},children:b._count?.students??0})]}),(0,f.jsxs)(`div`,{style:{padding:`14px`,border:`1px solid #eaecf0`,borderRadius:`9px`,gridColumn:`1 / span 2`},children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,color:`#667085`,fontWeight:800},children:`CLASS TEACHER`}),(0,f.jsx)(`div`,{style:{marginTop:`6px`,fontSize:`13px`,fontWeight:700},children:b.classTeacher?.name||`Not Assigned`}),b.classTeacher?.email&&(0,f.jsx)(`div`,{style:{marginTop:`4px`,fontSize:`10px`,color:`#98a2b3`},children:b.classTeacher.email})]}),(0,f.jsxs)(`div`,{style:{padding:`14px`,border:`1px solid #eaecf0`,borderRadius:`9px`},children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,color:`#667085`,fontWeight:800},children:`STATUS`}),(0,f.jsx)(`div`,{style:{marginTop:`6px`},children:(0,f.jsxs)(`span`,{style:{display:`inline-flex`,padding:`5px 9px`,borderRadius:`999px`,background:b.active?`#ecfdf3`:`#fef2f2`,color:b.active?`#067647`:`#b42318`,fontSize:`10px`,fontWeight:700},children:[`●`,` `,b.active?`Active`:`Inactive`]})})]})]}),(0,f.jsxs)(`div`,{style:{padding:`17px`,background:`#f8fafc`,border:`1px solid #eaecf0`,borderRadius:`10px`},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,marginBottom:`13px`},children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h3`,{style:{margin:`0 0 4px`,fontSize:`14px`,fontWeight:800},children:`Students`}),(0,f.jsx)(`p`,{style:{margin:0,color:`#667085`,fontSize:`10px`},children:`Students currently belonging to this class.`})]}),(0,f.jsxs)(`span`,{style:{padding:`6px 10px`,borderRadius:`999px`,background:`#eef2ff`,color:`#4338ca`,fontSize:`10px`,fontWeight:700},children:[b.students?.length??0,` `,`Students`]})]}),!b.students||b.students.length===0?(0,f.jsx)(`div`,{style:{padding:`35px 15px`,textAlign:`center`,background:`#ffffff`,border:`1px solid #eaecf0`,borderRadius:`8px`,color:`#667085`,fontSize:`11px`},children:`No students found in this class.`}):(0,f.jsx)(`div`,{style:{overflowX:`auto`,background:`#ffffff`,border:`1px solid #eaecf0`,borderRadius:`8px`},children:(0,f.jsxs)(`table`,{style:{width:`100%`,minWidth:`620px`,borderCollapse:`collapse`,fontSize:`11px`},children:[(0,f.jsx)(`thead`,{children:(0,f.jsxs)(`tr`,{style:{background:`#f8fafc`},children:[(0,f.jsx)(`th`,{style:{padding:`10px 12px`,textAlign:`left`,color:`#667085`,fontSize:`9px`,fontWeight:800,borderBottom:`1px solid #eaecf0`},children:`Roll No`}),(0,f.jsx)(`th`,{style:{padding:`10px 12px`,textAlign:`left`,color:`#667085`,fontSize:`9px`,fontWeight:800,borderBottom:`1px solid #eaecf0`},children:`Student`}),(0,f.jsx)(`th`,{style:{padding:`10px 12px`,textAlign:`left`,color:`#667085`,fontSize:`9px`,fontWeight:800,borderBottom:`1px solid #eaecf0`},children:`Gender`}),(0,f.jsx)(`th`,{style:{padding:`10px 12px`,textAlign:`left`,color:`#667085`,fontSize:`9px`,fontWeight:800,borderBottom:`1px solid #eaecf0`},children:`Status`})]})}),(0,f.jsx)(`tbody`,{children:b.students.map(e=>(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`td`,{style:{padding:`11px 12px`,borderBottom:`1px solid #eef2f6`,fontWeight:700},children:e.rollNo}),(0,f.jsx)(`td`,{style:{padding:`11px 12px`,borderBottom:`1px solid #eef2f6`,fontWeight:600},children:e.name}),(0,f.jsx)(`td`,{style:{padding:`11px 12px`,borderBottom:`1px solid #eef2f6`,color:`#475467`},children:e.gender||`-`}),(0,f.jsx)(`td`,{style:{padding:`11px 12px`,borderBottom:`1px solid #eef2f6`},children:(0,f.jsxs)(`span`,{style:{display:`inline-flex`,padding:`4px 8px`,borderRadius:`999px`,background:e.active?`#ecfdf3`:`#f2f4f7`,color:e.active?`#067647`:`#667085`,fontSize:`9px`,fontWeight:700},children:[`●`,` `,e.active?`Active`:`Inactive`]})})]},e.id))})]})})]}),(0,f.jsx)(`div`,{style:{marginTop:`20px`,paddingTop:`16px`,borderTop:`1px solid #eaecf0`,display:`flex`,justifyContent:`flex-end`},children:(0,f.jsx)(`button`,{onClick:()=>x(null),style:re,children:`Close`})})]})]})})]})}var se=``,ce=`c833b3c2-aed0-4b5b-be65-16fd42b4e843`;function le(e){if(!e)return`-`;if(typeof e==`string`&&/^\d{4}-\d{2}-\d{2}$/.test(e)){let[t,n,r]=e.split(`-`);return new Date(Number(t),Number(n)-1,Number(r)).toLocaleDateString(`en-IN`,{day:`2-digit`,month:`short`,year:`numeric`})}let t=new Date(e);return Number.isNaN(t.getTime())?`-`:t.toLocaleDateString(`en-IN`,{day:`2-digit`,month:`short`,year:`numeric`})}function ue(e){if(!e)return`-`;let t=new Date(e);return Number.isNaN(t.getTime())?`-`:t.toLocaleTimeString(`en-IN`,{hour:`2-digit`,minute:`2-digit`})}function B(e){return e===`PRESENT`?`Present`:e===`ABSENT`?`Absent`:e===`UNMARKED`?`Unmarked`:e||`-`}function V(e){return e===`PRESENT`?{background:`#dcfce7`,color:`#166534`}:e===`ABSENT`?{background:`#fee2e2`,color:`#991b1b`}:{background:`#f3f4f6`,color:`#4b5563`}}function de(e){let t=Number(e||0);return t>=75?{background:`#dcfce7`,color:`#166534`}:t>=50?{background:`#fef3c7`,color:`#92400e`}:{background:`#fee2e2`,color:`#991b1b`}}function fe({title:e,value:t,subtitle:n,icon:r,type:i}){let a={total:{background:`#ffffff`,border:`#dbeafe`,iconBackground:`#eff6ff`,iconColor:`#2563eb`,accent:`#3b82f6`},present:{background:`#ffffff`,border:`#dcfce7`,iconBackground:`#f0fdf4`,iconColor:`#16a34a`,accent:`#22c55e`},absent:{background:`#ffffff`,border:`#fee2e2`,iconBackground:`#fef2f2`,iconColor:`#dc2626`,accent:`#ef4444`},unmarked:{background:`#ffffff`,border:`#e5e7eb`,iconBackground:`#f8fafc`,iconColor:`#64748b`,accent:`#94a3b8`},percentage:{background:`#ffffff`,border:`#ede9fe`,iconBackground:`#f5f3ff`,iconColor:`#7c3aed`,accent:`#8b5cf6`}},o=a[i]||a.total;return(0,f.jsxs)(`div`,{style:{position:`relative`,flex:`1 1 180px`,minWidth:`180px`,background:o.background,border:`1px solid ${o.border}`,borderRadius:`14px`,padding:`16px 17px`,boxSizing:`border-box`,overflow:`hidden`,boxShadow:`0 2px 7px rgba(15, 23, 42, 0.04)`},children:[(0,f.jsx)(`div`,{style:{position:`absolute`,top:0,left:0,width:`100%`,height:`3px`,background:o.accent}}),(0,f.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`flex-start`,gap:`12px`},children:[(0,f.jsxs)(`div`,{style:{minWidth:0},children:[(0,f.jsx)(`div`,{style:{fontSize:`11px`,color:`#6b7280`,fontWeight:`700`,textTransform:`uppercase`,letterSpacing:`0.35px`,marginBottom:`7px`},children:e}),(0,f.jsx)(`div`,{style:{fontSize:`27px`,lineHeight:`1.1`,fontWeight:`800`,color:`#111827`,letterSpacing:`-0.5px`},children:t}),n&&(0,f.jsx)(`div`,{style:{marginTop:`6px`,fontSize:`11px`,color:`#94a3b8`,fontWeight:`500`},children:n})]}),(0,f.jsx)(`div`,{style:{width:`40px`,height:`40px`,minWidth:`40px`,borderRadius:`11px`,background:o.iconBackground,color:o.iconColor,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`18px`,fontWeight:`800`,border:`1px solid ${o.border}`},children:r})]}),(0,f.jsxs)(`div`,{style:{marginTop:`13px`,display:`flex`,alignItems:`center`,gap:`6px`},children:[(0,f.jsx)(`span`,{style:{width:`5px`,height:`5px`,borderRadius:`50%`,background:o.accent}}),(0,f.jsx)(`span`,{style:{fontSize:`9px`,color:`#9ca3af`,fontWeight:`600`},children:`Attendance data`})]})]})}function pe({status:e}){let t=V(e);return(0,f.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:`6px`,padding:`5px 10px`,borderRadius:`999px`,fontSize:`12px`,fontWeight:`700`,background:t.background,color:t.color},children:[(0,f.jsx)(`span`,{style:{width:`6px`,height:`6px`,borderRadius:`50%`,background:t.color}}),B(e)]})}function me({value:e}){let t=de(e);return(0,f.jsxs)(`span`,{style:{display:`inline-block`,padding:`5px 10px`,borderRadius:`999px`,fontSize:`12px`,fontWeight:`700`,background:t.background,color:t.color},children:[Number(e||0).toFixed(2),`%`]})}function he({authToken:e,classes:t=[],students:n=[]}){let[r,i]=(0,l.useState)(`overview`),[a,o]=(0,l.useState)(`ALL`),[s,c]=(0,l.useState)(`ALL`),[u,d]=(0,l.useState)(`ALL`),[p,m]=(0,l.useState)(``),[h,g]=(0,l.useState)(``),[_,v]=(0,l.useState)({total:0,present:0,absent:0,unmarked:0,marked:0,attendancePercentage:0}),[y,b]=(0,l.useState)([]),[x,S]=(0,l.useState)([]),[C,w]=(0,l.useState)([]),[T,E]=(0,l.useState)(null),[D,O]=(0,l.useState)(!1),[k,A]=(0,l.useState)(``),[j,M]=(0,l.useState)(null),N=(0,l.useMemo)(()=>a===`ALL`?n:n.filter(e=>e.classId===a||e.class?.id===a),[n,a]);(0,l.useEffect)(()=>{s!==`ALL`&&!N.some(e=>e.id===s)&&c(`ALL`)},[N,s]);async function P(){if(!e){A(`Authentication token is missing.`);return}if(p&&h&&p>h){A(`From date cannot be greater than To date.`);return}O(!0),A(``);try{if(r===`overview`){let t=new URLSearchParams;t.set(`schoolId`,ce),a!==`ALL`&&t.set(`classId`,a),s!==`ALL`&&t.set(`studentId`,s),u!==`ALL`&&t.set(`status`,u),p&&t.set(`fromDate`,p),h&&t.set(`toDate`,h);let n=await fetch(`${se}/api/reports/summary?${t.toString()}`,{headers:{Authorization:`Bearer ${e}`}}),r=await n.json();if(!n.ok)throw Error(r.message||`Failed to load report`);v(r.summary||{total:0,present:0,absent:0,unmarked:0,marked:0,attendancePercentage:0}),b(r.attendance||[]),S([]),w([]),E(null)}if(r===`student`){if(s===`ALL`)throw Error(`Please select a student for the Student Report.`);let t=new URLSearchParams;t.set(`schoolId`,ce),p&&t.set(`fromDate`,p),h&&t.set(`toDate`,h),u!==`ALL`&&t.set(`status`,u);let n=await fetch(`${se}/api/reports/student/${s}?${t.toString()}`,{headers:{Authorization:`Bearer ${e}`}}),r=await n.json();if(!n.ok)throw Error(r.message||`Failed to load student report`);E(r.student||null),v(r.summary||{total:0,present:0,absent:0,unmarked:0,marked:0,attendancePercentage:0}),b(r.attendance||[]),S([]),w([])}if(r===`class`){if(a===`ALL`)throw Error(`Please select a class for the Class Report.`);let t=new URLSearchParams;t.set(`schoolId`,ce),p&&t.set(`fromDate`,p),h&&t.set(`toDate`,h);let n=await fetch(`${se}/api/reports/class/${a}?${t.toString()}`,{headers:{Authorization:`Bearer ${e}`}}),r=await n.json();if(!n.ok)throw Error(r.message||`Failed to load class report`);v(r.summary||{total:0,present:0,absent:0,unmarked:0,marked:0,attendancePercentage:0}),b(r.attendance||[]),S(r.studentSummary||[]),w([]),E(null)}if(r===`daily`){let t=new URLSearchParams;t.set(`schoolId`,ce),a!==`ALL`&&t.set(`classId`,a),p&&t.set(`fromDate`,p),h&&t.set(`toDate`,h);let n=await fetch(`${se}/api/reports/daily?${t.toString()}`,{headers:{Authorization:`Bearer ${e}`}}),r=await n.json();if(!n.ok)throw Error(r.message||`Failed to load daily report`);w(r.summary||[]),b(r.attendance||[]),v({total:r.attendance?.length||0,present:r.attendance?.filter(e=>e.status===`PRESENT`).length||0,absent:r.attendance?.filter(e=>e.status===`ABSENT`).length||0,unmarked:r.attendance?.filter(e=>e.status===`UNMARKED`).length||0,marked:r.attendance?.filter(e=>e.status===`PRESENT`||e.status===`ABSENT`).length||0,attendancePercentage:(()=>{let e=r.attendance||[],t=e.filter(e=>e.status===`PRESENT`).length,n=e.filter(e=>e.status===`PRESENT`||e.status===`ABSENT`).length;return n>0?Number((t/n*100).toFixed(2)):0})()}),S([]),E(null)}M(new Date)}catch(e){console.error(`Reports load error:`,e),A(e.message||`Failed to load report`)}finally{O(!1)}}(0,l.useEffect)(()=>{e&&P()},[e]);function F(){o(`ALL`),c(`ALL`),d(`ALL`),m(``),g(``),A(``)}function ee(e){i(e),A(``),v({total:0,present:0,absent:0,unmarked:0,marked:0,attendancePercentage:0}),b([]),S([]),w([]),E(null)}function I({title:e,description:t}){return(0,f.jsxs)(`div`,{style:{padding:`45px 20px`,textAlign:`center`,color:`#6b7280`},children:[(0,f.jsx)(`div`,{style:{fontSize:`34px`,marginBottom:`10px`},children:`📊`}),(0,f.jsx)(`div`,{style:{fontSize:`16px`,fontWeight:`700`,color:`#374151`,marginBottom:`5px`},children:e}),(0,f.jsx)(`div`,{style:{fontSize:`13px`},children:t})]})}function te(){return y.length?(0,f.jsx)(`div`,{style:{overflowX:`auto`},children:(0,f.jsxs)(`table`,{style:{width:`100%`,borderCollapse:`collapse`,minWidth:`720px`},children:[(0,f.jsx)(`thead`,{children:(0,f.jsx)(`tr`,{style:{background:`#f8fafc`},children:[`Date`,`Student`,`Roll No`,`Class`,`Status`].map(e=>(0,f.jsx)(`th`,{style:{padding:`13px 15px`,textAlign:`left`,fontSize:`12px`,color:`#64748b`,fontWeight:`700`,borderBottom:`1px solid #e5e7eb`},children:e},e))})}),(0,f.jsx)(`tbody`,{children:y.map((e,t)=>(0,f.jsxs)(`tr`,{style:{borderBottom:`1px solid #f1f5f9`},children:[(0,f.jsx)(`td`,{style:{padding:`14px 15px`,fontSize:`13px`,color:`#374151`},children:le(e.date)}),(0,f.jsx)(`td`,{style:{padding:`14px 15px`},children:(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,f.jsx)(`div`,{style:{width:`34px`,height:`34px`,borderRadius:`10px`,background:`#eff6ff`,color:`#2563eb`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontWeight:`700`,fontSize:`13px`},children:(e.student?.name||`S`).charAt(0).toUpperCase()}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{style:{fontSize:`13px`,fontWeight:`700`,color:`#111827`},children:e.student?.name||`-`}),(0,f.jsx)(`div`,{style:{fontSize:`11px`,color:`#94a3b8`,marginTop:`2px`},children:`Student`})]})]})}),(0,f.jsx)(`td`,{style:{padding:`14px 15px`,fontSize:`13px`,color:`#475569`},children:e.student?.rollNo||`-`}),(0,f.jsxs)(`td`,{style:{padding:`14px 15px`},children:[(0,f.jsx)(`div`,{style:{fontSize:`13px`,fontWeight:`600`,color:`#374151`},children:e.class?.name||`-`}),(0,f.jsxs)(`div`,{style:{fontSize:`11px`,color:`#94a3b8`,marginTop:`2px`},children:[`Section`,` `,e.class?.section||`-`]})]}),(0,f.jsx)(`td`,{style:{padding:`14px 15px`},children:(0,f.jsx)(pe,{status:e.status})})]},e.id||t))})]})}):(0,f.jsx)(I,{title:`No attendance records`,description:`No attendance records match the selected filters.`})}function ne(){return x.length?(0,f.jsx)(`div`,{style:{overflowX:`auto`},children:(0,f.jsxs)(`table`,{style:{width:`100%`,borderCollapse:`collapse`,minWidth:`850px`},children:[(0,f.jsx)(`thead`,{children:(0,f.jsx)(`tr`,{style:{background:`#f8fafc`},children:[`Student`,`Roll No`,`Total`,`Present`,`Absent`,`Unmarked`,`Attendance`].map(e=>(0,f.jsx)(`th`,{style:{padding:`13px 15px`,textAlign:`left`,fontSize:`12px`,color:`#64748b`,fontWeight:`700`,borderBottom:`1px solid #e5e7eb`},children:e},e))})}),(0,f.jsx)(`tbody`,{children:x.map(e=>(0,f.jsxs)(`tr`,{style:{borderBottom:`1px solid #f1f5f9`},children:[(0,f.jsx)(`td`,{style:{padding:`14px 15px`},children:(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,f.jsx)(`div`,{style:{width:`34px`,height:`34px`,borderRadius:`10px`,background:`#f5f3ff`,color:`#7c3aed`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontWeight:`700`},children:(e.name||`S`).charAt(0).toUpperCase()}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{style:{fontWeight:`700`,fontSize:`13px`,color:`#111827`},children:e.name}),(0,f.jsx)(`div`,{style:{fontSize:`11px`,color:`#94a3b8`,marginTop:`2px`},children:`Student`})]})]})}),(0,f.jsx)(`td`,{style:{padding:`14px 15px`,fontSize:`13px`},children:e.rollNo||`-`}),(0,f.jsx)(`td`,{style:{padding:`14px 15px`,fontSize:`13px`},children:e.total}),(0,f.jsx)(`td`,{style:{padding:`14px 15px`,fontSize:`13px`,fontWeight:`700`,color:`#15803d`},children:e.present}),(0,f.jsx)(`td`,{style:{padding:`14px 15px`,fontSize:`13px`,fontWeight:`700`,color:`#dc2626`},children:e.absent}),(0,f.jsx)(`td`,{style:{padding:`14px 15px`,fontSize:`13px`,color:`#64748b`},children:e.unmarked}),(0,f.jsx)(`td`,{style:{padding:`14px 15px`},children:(0,f.jsx)(me,{value:e.attendancePercentage})})]},e.studentId))})]})}):(0,f.jsx)(I,{title:`No student summary`,description:`No student attendance data is available for these filters.`})}function L(){return C.length?(0,f.jsx)(`div`,{style:{overflowX:`auto`},children:(0,f.jsxs)(`table`,{style:{width:`100%`,borderCollapse:`collapse`,minWidth:`700px`},children:[(0,f.jsx)(`thead`,{children:(0,f.jsx)(`tr`,{style:{background:`#f8fafc`},children:[`Date`,`Total`,`Present`,`Absent`,`Unmarked`,`Attendance`].map(e=>(0,f.jsx)(`th`,{style:{padding:`13px 15px`,textAlign:`left`,fontSize:`12px`,color:`#64748b`,fontWeight:`700`,borderBottom:`1px solid #e5e7eb`},children:e},e))})}),(0,f.jsx)(`tbody`,{children:C.map(e=>(0,f.jsxs)(`tr`,{style:{borderBottom:`1px solid #f1f5f9`},children:[(0,f.jsx)(`td`,{style:{padding:`14px 15px`,fontWeight:`700`,fontSize:`13px`,color:`#111827`},children:le(e.date)}),(0,f.jsx)(`td`,{style:{padding:`14px 15px`,fontSize:`13px`},children:e.total}),(0,f.jsx)(`td`,{style:{padding:`14px 15px`,fontWeight:`700`,color:`#15803d`},children:e.present}),(0,f.jsx)(`td`,{style:{padding:`14px 15px`,fontWeight:`700`,color:`#dc2626`},children:e.absent}),(0,f.jsx)(`td`,{style:{padding:`14px 15px`,color:`#64748b`},children:e.unmarked}),(0,f.jsx)(`td`,{style:{padding:`14px 15px`},children:(0,f.jsx)(me,{value:e.attendancePercentage})})]},e.date))})]})}):(0,f.jsx)(I,{title:`No daily attendance`,description:`No daily attendance data is available for these filters.`})}function R({children:e}){return(0,f.jsx)(`label`,{style:{display:`block`,fontSize:`12px`,fontWeight:`700`,color:`#475569`,marginBottom:`7px`},children:e})}function z(){return{width:`100%`,height:`42px`,padding:`0 12px`,border:`1px solid #dbe2ea`,borderRadius:`10px`,background:`#ffffff`,color:`#1f2937`,fontSize:`13px`,outline:`none`,boxSizing:`border-box`}}return(0,f.jsxs)(`div`,{style:{minHeight:`100%`,background:`#f8fafc`,padding:`24px`,boxSizing:`border-box`},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,gap:`24px`,marginBottom:`22px`,padding:`4px 2px`,flexWrap:`wrap`},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`13px`},children:[(0,f.jsx)(`div`,{style:{width:`44px`,height:`44px`,borderRadius:`12px`,background:`#eef2ff`,color:`#4f46e5`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`20px`,boxShadow:`0 2px 5px rgba(79, 70, 229, 0.08)`},children:`📊`}),(0,f.jsxs)(`div`,{children:[(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`9px`,flexWrap:`wrap`},children:[(0,f.jsx)(`h1`,{style:{margin:0,fontSize:`23px`,lineHeight:`1.2`,fontWeight:`800`,color:`#111827`,letterSpacing:`-0.3px`},children:`Attendance Reports`}),(0,f.jsx)(`span`,{style:{display:`inline-flex`,alignItems:`center`,padding:`4px 7px`,borderRadius:`999px`,background:`#ecfdf5`,border:`1px solid #bbf7d0`,color:`#15803d`,fontSize:`9px`,fontWeight:`800`,letterSpacing:`0.4px`},children:`LIVE DATA`})]}),(0,f.jsx)(`p`,{style:{margin:`6px 0 0`,fontSize:`12px`,color:`#7b8494`},children:`Analyze attendance, student performance and class-wise trends`})]})]}),(0,f.jsx)(`div`,{style:{display:`flex`,alignItems:`center`},children:(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`9px`,padding:`8px 11px`,border:`1px solid #e5e7eb`,borderRadius:`10px`,background:`#ffffff`},children:[(0,f.jsx)(`span`,{style:{width:`8px`,height:`8px`,borderRadius:`50%`,background:`#22c55e`,boxShadow:`0 0 0 3px #dcfce7`,flexShrink:0}}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{style:{fontSize:`9px`,fontWeight:`700`,color:`#9ca3af`,textTransform:`uppercase`,letterSpacing:`0.4px`},children:`Report Status`}),(0,f.jsx)(`div`,{style:{marginTop:`2px`,fontSize:`11px`,fontWeight:`650`,color:`#374151`},children:j?`Updated ${ue(j)}`:`Ready to generate`})]})]})})]}),(0,f.jsx)(`div`,{style:{display:`flex`,gap:`8px`,flexWrap:`wrap`,marginBottom:`18px`},children:[[`overview`,`Overview`],[`student`,`Student`],[`class`,`Class`],[`daily`,`Daily`]].map(([e,t])=>(0,f.jsx)(`button`,{onClick:()=>ee(e),style:{border:r===e?`1px solid #4f46e5`:`1px solid #e2e8f0`,background:r===e?`#4f46e5`:`#ffffff`,color:r===e?`#ffffff`:`#475569`,borderRadius:`10px`,padding:`9px 15px`,fontSize:`13px`,fontWeight:`700`,cursor:`pointer`},children:t},e))}),(0,f.jsxs)(`div`,{style:{background:`#ffffff`,border:`1px solid #e5e7eb`,borderRadius:`16px`,padding:`20px`,marginBottom:`20px`,boxShadow:`0 2px 8px rgba(15, 23, 42, 0.04)`},children:[(0,f.jsx)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,marginBottom:`17px`,gap:`10px`,flexWrap:`wrap`},children:(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h2`,{style:{margin:0,fontSize:`15px`,color:`#111827`},children:`Report Filters`}),(0,f.jsx)(`p`,{style:{margin:`4px 0 0`,fontSize:`12px`,color:`#94a3b8`},children:`Choose the data you want to analyze`})]})}),(0,f.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(170px, 1fr))`,gap:`14px`},children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(R,{children:`Class`}),(0,f.jsxs)(`select`,{value:a,onChange:e=>o(e.target.value),style:z(),children:[(0,f.jsx)(`option`,{value:`ALL`,children:`All Classes`}),t.map(e=>(0,f.jsxs)(`option`,{value:e.id,children:[e.name,` - `,e.section]},e.id))]})]}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(R,{children:`Student`}),(0,f.jsxs)(`select`,{value:s,onChange:e=>c(e.target.value),style:z(),children:[(0,f.jsx)(`option`,{value:`ALL`,children:`All Students`}),N.map(e=>(0,f.jsxs)(`option`,{value:e.id,children:[e.name,` - Roll `,e.rollNo]},e.id))]})]}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(R,{children:`Status`}),(0,f.jsxs)(`select`,{value:u,onChange:e=>d(e.target.value),style:z(),children:[(0,f.jsx)(`option`,{value:`ALL`,children:`All Status`}),(0,f.jsx)(`option`,{value:`PRESENT`,children:`Present`}),(0,f.jsx)(`option`,{value:`ABSENT`,children:`Absent`}),(0,f.jsx)(`option`,{value:`UNMARKED`,children:`Unmarked`})]})]}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(R,{children:`From Date`}),(0,f.jsx)(`input`,{type:`date`,value:p,onChange:e=>m(e.target.value),style:z()})]}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(R,{children:`To Date`}),(0,f.jsx)(`input`,{type:`date`,value:h,onChange:e=>g(e.target.value),style:z()})]})]}),(0,f.jsxs)(`div`,{style:{display:`flex`,justifyContent:`flex-end`,gap:`9px`,marginTop:`17px`,flexWrap:`wrap`},children:[(0,f.jsx)(`button`,{onClick:F,style:{border:`1px solid #dbe2ea`,background:`#ffffff`,color:`#475569`,borderRadius:`10px`,padding:`10px 16px`,fontSize:`13px`,fontWeight:`700`,cursor:`pointer`},children:`Clear Filters`}),(0,f.jsx)(`button`,{onClick:P,disabled:D,style:{border:`1px solid #4f46e5`,background:D?`#a5b4fc`:`#4f46e5`,color:`#ffffff`,borderRadius:`10px`,padding:`10px 18px`,fontSize:`13px`,fontWeight:`700`,cursor:D?`not-allowed`:`pointer`},children:D?`Generating...`:`Generate Report`})]})]}),k&&(0,f.jsx)(`div`,{style:{background:`#fef2f2`,border:`1px solid #fecaca`,color:`#991b1b`,borderRadius:`12px`,padding:`12px 15px`,marginBottom:`18px`,fontSize:`13px`,fontWeight:`600`},children:k}),(0,f.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(180px, 1fr))`,gap:`14px`,marginBottom:`20px`},children:[(0,f.jsx)(fe,{title:`Total Records`,value:_.total,subtitle:`Attendance records`,icon:`▦`,type:`total`}),(0,f.jsx)(fe,{title:`Present`,value:_.present,subtitle:`Students present`,icon:`✓`,type:`present`}),(0,f.jsx)(fe,{title:`Absent`,value:_.absent,subtitle:`Students absent`,icon:`!`,type:`absent`}),(0,f.jsx)(fe,{title:`Unmarked`,value:_.unmarked,subtitle:`Not marked yet`,icon:`—`,type:`unmarked`}),(0,f.jsx)(fe,{title:`Attendance`,value:`${Number(_.attendancePercentage||0).toFixed(2)}%`,subtitle:`Present / marked`,icon:`%`,type:`percentage`})]}),r===`student`&&T&&(0,f.jsx)(`div`,{style:{background:`#ffffff`,border:`1px solid #e5e7eb`,borderRadius:`16px`,padding:`18px 20px`,marginBottom:`20px`},children:(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`14px`},children:[(0,f.jsx)(`div`,{style:{width:`48px`,height:`48px`,borderRadius:`14px`,background:`#eff6ff`,color:`#2563eb`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`18px`,fontWeight:`800`},children:(T.name||`S`).charAt(0).toUpperCase()}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{style:{fontSize:`16px`,fontWeight:`800`,color:`#111827`},children:T.name}),(0,f.jsxs)(`div`,{style:{marginTop:`3px`,fontSize:`12px`,color:`#64748b`},children:[`Roll No:`,` `,T.rollNo||`-`,` • `,`Class:`,` `,T.class?.name||`-`,` - `,T.class?.section||`-`]})]})]})}),(0,f.jsxs)(`div`,{style:{background:`#ffffff`,border:`1px solid #e5e7eb`,borderRadius:`16px`,overflow:`hidden`,boxShadow:`0 2px 8px rgba(15, 23, 42, 0.04)`},children:[r===`overview`&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(`div`,{style:{padding:`18px 20px`,borderBottom:`1px solid #e5e7eb`},children:[(0,f.jsx)(`h2`,{style:{margin:0,fontSize:`16px`,color:`#111827`},children:`Attendance Records`}),(0,f.jsx)(`p`,{style:{margin:`4px 0 0`,fontSize:`12px`,color:`#94a3b8`},children:`Detailed attendance information`})]}),(0,f.jsx)(te,{})]}),r===`student`&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(`div`,{style:{padding:`18px 20px`,borderBottom:`1px solid #e5e7eb`},children:[(0,f.jsx)(`h2`,{style:{margin:0,fontSize:`16px`,color:`#111827`},children:`Student Attendance`}),(0,f.jsx)(`p`,{style:{margin:`4px 0 0`,fontSize:`12px`,color:`#94a3b8`},children:`Individual attendance history`})]}),(0,f.jsx)(te,{})]}),r===`class`&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(`div`,{style:{padding:`18px 20px`,borderBottom:`1px solid #e5e7eb`},children:[(0,f.jsx)(`h2`,{style:{margin:0,fontSize:`16px`,color:`#111827`},children:`Student Performance`}),(0,f.jsx)(`p`,{style:{margin:`4px 0 0`,fontSize:`12px`,color:`#94a3b8`},children:`Student-wise attendance for the selected class`})]}),(0,f.jsx)(ne,{}),(0,f.jsx)(`div`,{style:{padding:`18px 20px`,borderTop:`1px solid #e5e7eb`,borderBottom:`1px solid #e5e7eb`},children:(0,f.jsx)(`h2`,{style:{margin:0,fontSize:`16px`,color:`#111827`},children:`Attendance Records`})}),(0,f.jsx)(te,{})]}),r===`daily`&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(`div`,{style:{padding:`18px 20px`,borderBottom:`1px solid #e5e7eb`},children:[(0,f.jsx)(`h2`,{style:{margin:0,fontSize:`16px`,color:`#111827`},children:`Daily Attendance`}),(0,f.jsx)(`p`,{style:{margin:`4px 0 0`,fontSize:`12px`,color:`#94a3b8`},children:`Date-wise attendance performance`})]}),(0,f.jsx)(L,{}),(0,f.jsx)(`div`,{style:{padding:`18px 20px`,borderTop:`1px solid #e5e7eb`,borderBottom:`1px solid #e5e7eb`},children:(0,f.jsx)(`h2`,{style:{margin:0,fontSize:`16px`,color:`#111827`},children:`Attendance Records`})}),(0,f.jsx)(te,{})]})]})]})}var H=``,ge=`c833b3c2-aed0-4b5b-be65-16fd42b4e843`;function _e({authToken:e,currentUser:t}){let[n,r]=(0,l.useState)(null),[i,a]=(0,l.useState)(!1),[o,s]=(0,l.useState)(!1),[c,u]=(0,l.useState)(``),[d,p]=(0,l.useState)(``),[m,h]=(0,l.useState)({name:``,address:``,phone:``,email:``}),[g,_]=(0,l.useState)({currentPassword:``,newPassword:``,confirmPassword:``}),[v,y]=(0,l.useState)(!1),[b,x]=(0,l.useState)(``),[S,C]=(0,l.useState)(``),[w,T]=(0,l.useState)(!1),[E,D]=(0,l.useState)(!1),[O,k]=(0,l.useState)(!1),A=()=>({Authorization:`Bearer ${e||localStorage.getItem(`authToken`)}`,"Content-Type":`application/json`}),j=async()=>{if(!(e||localStorage.getItem(`authToken`))){a(!1),u(`Authentication required. Please login again.`),p(`error`);return}try{a(!0),u(``),p(``);let e=await fetch(`${H}/api/schools/${ge}`,{headers:A()}),t=await e.json();if(e.status===401){localStorage.removeItem(`authToken`),localStorage.removeItem(`user`),u(`Your session has expired. Please login again.`),p(`error`);return}if(!e.ok){u(t.message||`Failed to load school information`),p(`error`);return}t.success&&(r(t.school),h({name:t.school.name||``,address:t.school.address||``,phone:t.school.phone||``,email:t.school.email||``}))}catch(e){console.error(`Load school error:`,e),u(`Failed to connect to backend`),p(`error`)}finally{a(!1)}};(0,l.useEffect)(()=>{j()},[e]);let M=(e,t)=>{h(n=>({...n,[e]:t}))},N=(e,t)=>{_(n=>({...n,[e]:t})),x(``),C(``)},P=async e=>{if(e.preventDefault(),t?.role!==`SUPER_ADMIN`){u(`Only SUPER_ADMIN can update school information.`),p(`error`);return}if(!m.name.trim()){u(`School name is required.`),p(`error`);return}try{s(!0),u(``),p(``);let e=await fetch(`${H}/api/schools/${ge}`,{method:`PUT`,headers:A(),body:JSON.stringify({name:m.name.trim(),address:m.address.trim(),phone:m.phone.trim(),email:m.email.trim().toLowerCase()})}),t=await e.json();if(e.status===401){localStorage.removeItem(`authToken`),localStorage.removeItem(`user`),u(`Your session has expired. Please login again.`),p(`error`);return}if(e.status===403){u(`Only SUPER_ADMIN can update school information.`),p(`error`);return}if(!e.ok){u(t.message||`Failed to update school information`),p(`error`);return}t.success&&(r(t.school),h({name:t.school.name||``,address:t.school.address||``,phone:t.school.phone||``,email:t.school.email||``}),u(`School information updated successfully.`),p(`success`))}catch(e){console.error(`Save school error:`,e),u(`Failed to connect to backend`),p(`error`)}finally{s(!1)}},F=async e=>{e.preventDefault(),x(``),C(``);let{currentPassword:t,newPassword:n,confirmPassword:r}=g;if(!t){x(`Please enter your current password.`),C(`error`);return}if(!n){x(`Please enter a new password.`),C(`error`);return}if(n.length<6){x(`New password must be at least 6 characters.`),C(`error`);return}if(!r){x(`Please confirm your new password.`),C(`error`);return}if(n!==r){x(`New password and confirm password do not match.`),C(`error`);return}if(t===n){x(`New password must be different from your current password.`),C(`error`);return}try{y(!0);let e=await fetch(`${H}/api/auth/change-password`,{method:`POST`,headers:A(),body:JSON.stringify({currentPassword:t,newPassword:n,confirmPassword:r})}),i=await e.json();if(e.status===401){x(i.message||`Current password is incorrect.`),C(`error`);return}if(e.status===400){x(i.message||`Please check your password details.`),C(`error`);return}if(!e.ok){x(i.message||`Failed to change password.`),C(`error`);return}i.success&&(x(`Password changed successfully.`),C(`success`),_({currentPassword:``,newPassword:``,confirmPassword:``}),T(!1),D(!1),k(!1))}catch(e){console.error(`Change password error:`,e),x(`Failed to connect to backend.`),C(`error`)}finally{y(!1)}},ee=(()=>{let e=g.newPassword;if(!e)return{label:``,className:``,width:`0%`};if(e.length<6)return{label:`Too short`,className:`weak`,width:`25%`};let t=0;return e.length>=8&&t++,/[A-Z]/.test(e)&&t++,/[0-9]/.test(e)&&t++,/[^A-Za-z0-9]/.test(e)&&t++,t<=1?{label:`Weak`,className:`weak`,width:`35%`}:t===2?{label:`Medium`,className:`medium`,width:`60%`}:{label:`Strong`,className:`strong`,width:`100%`}})();return(0,f.jsxs)(`div`,{className:`settings-page`,children:[(0,f.jsx)(`style`,{children:`

                .settings-page {
                    width: 100%;
                    color: #172033;
                    font-family:
                        Inter,
                        ui-sans-serif,
                        system-ui,
                        -apple-system,
                        BlinkMacSystemFont,
                        "Segoe UI",
                        sans-serif;
                }


                .settings-page *,
                .settings-page *::before,
                .settings-page *::after {
                    box-sizing: border-box;
                }


                /* =========================================
                   HEADER
                ========================================= */

                .settings-header {
                    margin-bottom: 25px;
                }


                .settings-kicker {
                    display: inline-flex;
                    align-items: center;
                    padding: 7px 11px;
                    margin-bottom: 9px;
                    border-radius: 8px;
                    background: #edf3ff;
                    color: #315ca8;
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 0.08em;
                    text-transform: uppercase;
                }


                .settings-title {
                    margin: 0;
                    color: #182235;
                    font-size: 28px;
                    line-height: 1.2;
                    font-weight: 800;
                }


                .settings-subtitle {
                    margin: 7px 0 0;
                    color: #7a8597;
                    font-size: 13px;
                }


                /* =========================================
                   MESSAGE
                ========================================= */

                .settings-message {
                    display: flex;
                    align-items: center;
                    gap: 9px;
                    margin-bottom: 18px;
                    padding: 12px 14px;
                    border-radius: 10px;
                    font-size: 12px;
                    font-weight: 700;
                }


                .settings-message.success {
                    background: #ecfdf3;
                    border: 1px solid #ccefd9;
                    color: #166534;
                }


                .settings-message.error {
                    background: #fff1f2;
                    border: 1px solid #ffd6db;
                    color: #be123c;
                }


                /* =========================================
                   CARD
                ========================================= */

                .settings-card {
                    margin-bottom: 20px;
                    padding: 24px;
                    border: 1px solid #e3e8f0;
                    border-radius: 15px;
                    background: #ffffff;
                    box-shadow:
                        0 4px 18px
                        rgba(30, 45, 70, 0.04);
                }


                .settings-card-header {
                    display: flex;
                    align-items: flex-start;
                    gap: 13px;
                    margin-bottom: 22px;
                }


                .settings-card-icon {
                    width: 38px;
                    height: 38px;
                    flex-shrink: 0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 10px;
                    background: #edf3ff;
                    color: #2563eb;
                    font-size: 12px;
                    font-weight: 900;
                }


                .security-icon {
                    background: #f3efff;
                    color: #6d4dcc;
                }


                .settings-card-header h2 {
                    margin: 0;
                    color: #202b3d;
                    font-size: 17px;
                    font-weight: 800;
                }


                .settings-card-header p {
                    margin: 5px 0 0;
                    color: #8993a4;
                    font-size: 12px;
                    line-height: 1.5;
                }


                /* =========================================
                   FORM
                ========================================= */

                .settings-form-grid {
                    display: grid;
                    grid-template-columns:
                        repeat(2, minmax(0, 1fr));
                    gap: 17px;
                }


                .settings-field {
                    display: flex;
                    flex-direction: column;
                    gap: 7px;
                }


                .settings-field.full {
                    grid-column: 1 / -1;
                }


                .settings-label {
                    color: #59667a;
                    font-size: 11px;
                    font-weight: 800;
                    letter-spacing: 0.03em;
                }


                .settings-input {
                    width: 100%;
                    height: 43px;
                    padding: 0 12px;
                    border: 1px solid #dfe5ee;
                    border-radius: 9px;
                    background: #ffffff;
                    color: #263247;
                    font-size: 13px;
                    outline: none;
                    transition:
                        border-color 0.18s,
                        box-shadow 0.18s;
                }


                .settings-input:focus {
                    border-color: #7da6f8;
                    box-shadow:
                        0 0 0 3px
                        rgba(37, 99, 235, 0.08);
                }


                .settings-input:disabled {
                    background: #f8fafc;
                    color: #667085;
                    cursor: not-allowed;
                }


                .settings-actions {
                    margin-top: 20px;
                    display: flex;
                    justify-content: flex-end;
                }


                .primary-button {
                    min-height: 42px;
                    padding: 0 17px;
                    border: none;
                    border-radius: 9px;
                    background: #2563eb;
                    color: #ffffff;
                    font-size: 12px;
                    font-weight: 800;
                    cursor: pointer;
                    box-shadow:
                        0 5px 12px
                        rgba(37, 99, 235, 0.18);
                    transition:
                        transform 0.15s,
                        background 0.15s;
                }


                .primary-button:hover {
                    background: #1d4ed8;
                    transform: translateY(-1px);
                }


                .primary-button:disabled {
                    opacity: 0.55;
                    cursor: not-allowed;
                    transform: none;
                    box-shadow: none;
                }


                /* =========================================
                   CURRENT SCHOOL
                ========================================= */

                .school-info-grid {
                    display: grid;
                    grid-template-columns:
                        repeat(4, minmax(0, 1fr));
                    gap: 12px;
                }


                .school-info-item {
                    min-height: 82px;
                    padding: 15px;
                    border: 1px solid #e7ebf1;
                    border-radius: 11px;
                    background: #fafbfd;
                }


                .school-info-label {
                    display: block;
                    margin-bottom: 7px;
                    color: #98a2b3;
                    font-size: 9px;
                    font-weight: 800;
                    letter-spacing: 0.07em;
                    text-transform: uppercase;
                }


                .school-info-value {
                    color: #344054;
                    font-size: 12px;
                    font-weight: 800;
                    word-break: break-word;
                }


                /* =========================================
                   PASSWORD FORM
                ========================================= */

                .password-form {
                    max-width: 650px;
                }


                .password-field {
                    margin-bottom: 17px;
                }


                .password-wrapper {
                    position: relative;
                }


                .password-input {
                    padding-right: 76px;
                }


                .password-toggle {
                    position: absolute;
                    top: 50%;
                    right: 8px;
                    transform: translateY(-50%);
                    min-width: 58px;
                    height: 29px;
                    border: 1px solid #e1e6ee;
                    border-radius: 7px;
                    background: #f8fafc;
                    color: #59667a;
                    font-size: 10px;
                    font-weight: 800;
                    cursor: pointer;
                }


                .password-toggle:hover {
                    background: #eef2f7;
                }


                .password-help {
                    margin-top: 6px;
                    color: #98a2b3;
                    font-size: 10px;
                    line-height: 1.5;
                }


                .password-strength {
                    margin-top: 7px;
                }


                .password-strength-top {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 5px;
                }


                .password-strength-label {
                    color: #98a2b3;
                    font-size: 10px;
                    font-weight: 700;
                }


                .password-strength-value {
                    font-size: 10px;
                    font-weight: 800;
                }


                .password-strength-value.weak {
                    color: #dc2626;
                }


                .password-strength-value.medium {
                    color: #b45309;
                }


                .password-strength-value.strong {
                    color: #15803d;
                }


                .password-strength-bar {
                    width: 100%;
                    height: 5px;
                    overflow: hidden;
                    border-radius: 999px;
                    background: #edf0f4;
                }


                .password-strength-fill {
                    height: 100%;
                    border-radius: inherit;
                    transition:
                        width 0.2s ease,
                        background 0.2s ease;
                }


                .password-strength-fill.weak {
                    background: #ef4444;
                }


                .password-strength-fill.medium {
                    background: #f59e0b;
                }


                .password-strength-fill.strong {
                    background: #22c55e;
                }


                .security-note {
                    margin-top: 17px;
                    padding: 11px 13px;
                    border: 1px solid #e7e3f7;
                    border-radius: 9px;
                    background: #faf9ff;
                    color: #665b86;
                    font-size: 11px;
                    line-height: 1.6;
                }


                /* =========================================
                   LOADING
                ========================================= */

                .settings-loading {
                    min-height: 150px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #7a8597;
                    font-size: 12px;
                }


                .loading-spinner {
                    width: 22px;
                    height: 22px;
                    margin-right: 9px;
                    border: 3px solid #e5e7eb;
                    border-top-color: #2563eb;
                    border-radius: 50%;
                    animation:
                        settings-spin
                        0.8s
                        linear
                        infinite;
                }


                @keyframes settings-spin {

                    to {
                        transform:
                            rotate(360deg);
                    }

                }


                /* =========================================
                   RESPONSIVE
                ========================================= */

                @media (max-width: 900px) {

                    .school-info-grid {
                        grid-template-columns:
                            repeat(2, minmax(0, 1fr));
                    }

                }


                @media (max-width: 700px) {

                    .settings-title {
                        font-size: 24px;
                    }


                    .settings-card {
                        padding: 18px;
                    }


                    .settings-form-grid {
                        grid-template-columns: 1fr;
                    }


                    .settings-field.full {
                        grid-column: auto;
                    }


                    .school-info-grid {
                        grid-template-columns: 1fr;
                    }


                    .settings-actions {
                        justify-content: stretch;
                    }


                    .settings-actions
                    .primary-button {
                        width: 100%;
                    }

                }

            `}),(0,f.jsxs)(`div`,{className:`settings-header`,children:[(0,f.jsx)(`div`,{className:`settings-kicker`,children:`System Settings`}),(0,f.jsx)(`h1`,{className:`settings-title`,children:`Settings`}),(0,f.jsx)(`p`,{className:`settings-subtitle`,children:`Manage your school information and account security.`})]}),c&&(0,f.jsxs)(`div`,{className:`settings-message ${d===`success`?`success`:`error`}`,children:[(0,f.jsx)(`span`,{children:d===`success`?`✓`:`!`}),(0,f.jsx)(`span`,{children:c})]}),(0,f.jsxs)(`div`,{className:`settings-card`,children:[(0,f.jsxs)(`div`,{className:`settings-card-header`,children:[(0,f.jsx)(`div`,{className:`settings-card-icon`,children:`SC`}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h2`,{children:`School Settings`}),(0,f.jsx)(`p`,{children:`Update your school's basic information.`})]})]}),i?(0,f.jsxs)(`div`,{className:`settings-loading`,children:[(0,f.jsx)(`div`,{className:`loading-spinner`}),`Loading school information...`]}):(0,f.jsxs)(`form`,{onSubmit:P,children:[(0,f.jsxs)(`div`,{className:`settings-form-grid`,children:[(0,f.jsxs)(`div`,{className:`settings-field`,children:[(0,f.jsx)(`label`,{className:`settings-label`,children:`School Name`}),(0,f.jsx)(`input`,{className:`settings-input`,type:`text`,value:m.name,placeholder:`Enter school name`,onChange:e=>M(`name`,e.target.value),disabled:t?.role!==`SUPER_ADMIN`})]}),(0,f.jsxs)(`div`,{className:`settings-field`,children:[(0,f.jsx)(`label`,{className:`settings-label`,children:`Phone`}),(0,f.jsx)(`input`,{className:`settings-input`,type:`tel`,value:m.phone,placeholder:`Enter school phone`,onChange:e=>M(`phone`,e.target.value),disabled:t?.role!==`SUPER_ADMIN`})]}),(0,f.jsxs)(`div`,{className:`settings-field full`,children:[(0,f.jsx)(`label`,{className:`settings-label`,children:`Address`}),(0,f.jsx)(`input`,{className:`settings-input`,type:`text`,value:m.address,placeholder:`Enter school address`,onChange:e=>M(`address`,e.target.value),disabled:t?.role!==`SUPER_ADMIN`})]}),(0,f.jsxs)(`div`,{className:`settings-field full`,children:[(0,f.jsx)(`label`,{className:`settings-label`,children:`Email`}),(0,f.jsx)(`input`,{className:`settings-input`,type:`email`,value:m.email,placeholder:`Enter school email`,onChange:e=>M(`email`,e.target.value),disabled:t?.role!==`SUPER_ADMIN`})]})]}),(0,f.jsx)(`div`,{className:`settings-actions`,children:t?.role===`SUPER_ADMIN`?(0,f.jsx)(`button`,{type:`submit`,className:`primary-button`,disabled:o,children:o?`Saving...`:`Save School Information`}):(0,f.jsx)(`span`,{style:{color:`#98a2b3`,fontSize:`11px`,fontWeight:700},children:`Only SUPER_ADMIN can edit school information.`})})]})]}),n&&(0,f.jsxs)(`div`,{className:`settings-card`,children:[(0,f.jsxs)(`div`,{className:`settings-card-header`,children:[(0,f.jsx)(`div`,{className:`settings-card-icon`,children:`✓`}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h2`,{children:`Current School Information`}),(0,f.jsx)(`p`,{children:`Information currently saved in the system.`})]})]}),(0,f.jsxs)(`div`,{className:`school-info-grid`,children:[(0,f.jsxs)(`div`,{className:`school-info-item`,children:[(0,f.jsx)(`span`,{className:`school-info-label`,children:`School`}),(0,f.jsx)(`span`,{className:`school-info-value`,children:n.name||`-`})]}),(0,f.jsxs)(`div`,{className:`school-info-item`,children:[(0,f.jsx)(`span`,{className:`school-info-label`,children:`Address`}),(0,f.jsx)(`span`,{className:`school-info-value`,children:n.address||`-`})]}),(0,f.jsxs)(`div`,{className:`school-info-item`,children:[(0,f.jsx)(`span`,{className:`school-info-label`,children:`Phone`}),(0,f.jsx)(`span`,{className:`school-info-value`,children:n.phone||`-`})]}),(0,f.jsxs)(`div`,{className:`school-info-item`,children:[(0,f.jsx)(`span`,{className:`school-info-label`,children:`Email`}),(0,f.jsx)(`span`,{className:`school-info-value`,children:n.email||`-`})]})]})]}),t?.role===`SUPER_ADMIN`&&(0,f.jsxs)(`div`,{className:`settings-card`,children:[(0,f.jsxs)(`div`,{className:`settings-card-header`,children:[(0,f.jsx)(`div`,{className:`settings-card-icon security-icon`,children:`🔐`}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h2`,{children:`Security Settings`}),(0,f.jsx)(`p`,{children:`Change the password for your administrator account.`})]})]}),b&&(0,f.jsxs)(`div`,{className:`settings-message ${S===`success`?`success`:`error`}`,children:[(0,f.jsx)(`span`,{children:S===`success`?`✓`:`!`}),(0,f.jsx)(`span`,{children:b})]}),(0,f.jsxs)(`form`,{className:`password-form`,onSubmit:F,children:[(0,f.jsxs)(`div`,{className:`settings-field password-field`,children:[(0,f.jsx)(`label`,{className:`settings-label`,children:`Current Password`}),(0,f.jsxs)(`div`,{className:`password-wrapper`,children:[(0,f.jsx)(`input`,{className:`settings-input password-input`,type:w?`text`:`password`,value:g.currentPassword,placeholder:`Enter current password`,onChange:e=>N(`currentPassword`,e.target.value),autoComplete:`current-password`}),(0,f.jsx)(`button`,{type:`button`,className:`password-toggle`,onClick:()=>T(e=>!e),children:w?`Hide`:`Show`})]})]}),(0,f.jsxs)(`div`,{className:`settings-field password-field`,children:[(0,f.jsx)(`label`,{className:`settings-label`,children:`New Password`}),(0,f.jsxs)(`div`,{className:`password-wrapper`,children:[(0,f.jsx)(`input`,{className:`settings-input password-input`,type:E?`text`:`password`,value:g.newPassword,placeholder:`Enter new password`,onChange:e=>N(`newPassword`,e.target.value),autoComplete:`new-password`}),(0,f.jsx)(`button`,{type:`button`,className:`password-toggle`,onClick:()=>D(e=>!e),children:E?`Hide`:`Show`})]}),(0,f.jsx)(`div`,{className:`password-help`,children:`Password must contain at least 6 characters.`}),g.newPassword&&(0,f.jsxs)(`div`,{className:`password-strength`,children:[(0,f.jsxs)(`div`,{className:`password-strength-top`,children:[(0,f.jsx)(`span`,{className:`password-strength-label`,children:`Password strength`}),(0,f.jsx)(`span`,{className:`password-strength-value ${ee.className}`,children:ee.label})]}),(0,f.jsx)(`div`,{className:`password-strength-bar`,children:(0,f.jsx)(`div`,{className:`password-strength-fill ${ee.className}`,style:{width:ee.width}})})]})]}),(0,f.jsxs)(`div`,{className:`settings-field password-field`,children:[(0,f.jsx)(`label`,{className:`settings-label`,children:`Confirm New Password`}),(0,f.jsxs)(`div`,{className:`password-wrapper`,children:[(0,f.jsx)(`input`,{className:`settings-input password-input`,type:O?`text`:`password`,value:g.confirmPassword,placeholder:`Confirm new password`,onChange:e=>N(`confirmPassword`,e.target.value),autoComplete:`new-password`}),(0,f.jsx)(`button`,{type:`button`,className:`password-toggle`,onClick:()=>k(e=>!e),children:O?`Hide`:`Show`})]}),g.confirmPassword&&g.newPassword&&(0,f.jsx)(`div`,{style:{marginTop:`6px`,color:g.newPassword===g.confirmPassword?`#15803d`:`#dc2626`,fontSize:`10px`,fontWeight:700},children:g.newPassword===g.confirmPassword?`✓ Passwords match`:`✕ Passwords do not match`})]}),(0,f.jsx)(`div`,{className:`security-note`,children:`🔒 Your current password is verified before the new password is saved. The new password is securely hashed by the backend.`}),(0,f.jsx)(`div`,{className:`settings-actions`,style:{justifyContent:`flex-start`},children:(0,f.jsx)(`button`,{type:`submit`,className:`primary-button`,disabled:v,children:v?`Changing Password...`:`Change Password`})})]})]})]})}var ve={SUPER_ADMIN:[`dashboard`,`students`,`classes`,`teachers`,`attendance`,`attendance-history`,`parents`,`notifications`,`ai-calls`,`reports`,`settings`],OFFICE_STAFF:[`dashboard`,`students`,`classes`,`attendance-history`,`parents`,`notifications`,`reports`],TEACHER:[`dashboard`,`attendance`,`attendance-history`,`ai-calls`],PARENT:[`dashboard`]};function ye(e,t){return!e||!t?!1:(ve[e]||[]).includes(t)}function be(e){return ve[e]||[]}function xe(e){let t=be(e);return t.includes(`dashboard`)?`dashboard`:t[0]||`dashboard`}function Se(e){switch(e){case`SUPER_ADMIN`:return`Super Admin`;case`OFFICE_STAFF`:return`Office Staff`;case`TEACHER`:return`Teacher`;case`PARENT`:return`Parent`;default:return e||`Unknown`}}var Ce=``,we=`c833b3c2-aed0-4b5b-be65-16fd42b4e843`,Te=[{id:`dashboard`,label:`Dashboard`,icon:`⌂`},{id:`students`,label:`Students`,icon:`ST`},{id:`classes`,label:`Classes`,icon:`CL`},{id:`teachers`,label:`Teachers`,icon:`TC`},{id:`attendance`,label:`Attendance`,icon:`✓`},{id:`attendance-history`,label:`Attendance History`,icon:`HI`},{id:`parents`,label:`Parents`,icon:`PR`},{id:`notifications`,label:`Notifications`,icon:`NT`},{id:`ai-calls`,label:`AI Call Conversations`,icon:`📞`},{id:`reports`,label:`Reports`,icon:`RP`},{id:`settings`,label:`Settings`,icon:`⚙`}];function Ee({ renderAiCalls }){let[e,t]=(0,l.useState)(()=>localStorage.getItem(`authToken`)||``),[n,r]=(0,l.useState)(()=>!!localStorage.getItem(`authToken`)),[i,a]=(0,l.useState)(()=>{try{let e=localStorage.getItem(`user`);return e?JSON.parse(e):null}catch{return null}}),[o,s]=(0,l.useState)(``),[c,u]=(0,l.useState)(``),[d,p]=(0,l.useState)(``),[m,g]=(0,l.useState)(!1),[_,v]=(0,l.useState)(`dashboard`),[y,b]=(0,l.useState)([]),[x,S]=(0,l.useState)([]),[C,w]=(0,l.useState)([]),[T,D]=(0,l.useState)(null),[O,A]=(0,l.useState)(``),j=i?.role||``,M=e=>e.status===401&&(localStorage.removeItem(`authToken`),localStorage.removeItem(`user`),t(``),a(null),r(!1),p(`Your session has expired. Please login again.`),!0),P=async()=>{if(p(``),!o.trim()||!c){p(`Email and password are required.`);return}try{g(!0);let e=await fetch(`${Ce}/api/auth/login`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({email:o.trim(),password:c})}),n=await e.json();if(!e.ok||!n.success){p(n.message||`Login failed.`);return}localStorage.setItem(`authToken`,n.token),localStorage.setItem(`user`,JSON.stringify(n.user)),t(n.token),a(n.user),r(!0),u(``),p(``),v(xe(n.user?.role))}catch(e){console.error(`Login error:`,e),p(`Unable to connect to backend.`)}finally{g(!1)}},F=()=>{localStorage.removeItem(`authToken`),localStorage.removeItem(`user`),t(``),a(null),r(!1),b([]),S([]),w([]),D(null),s(``),u(``),p(``),A(``),v(`dashboard`)},I=async()=>{let t=e||localStorage.getItem(`authToken`);if(t)try{let e=await fetch(`${Ce}/api/schools/${we}`,{headers:{Authorization:`Bearer ${t}`}});if(M(e))return;let n=await e.json();n.success&&D(n.school)}catch(e){console.error(`School error:`,e)}},te=async()=>{let t=e||localStorage.getItem(`authToken`);if(t)try{let e=await fetch(`${Ce}/api/students?schoolId=${we}`,{headers:{Authorization:`Bearer ${t}`}});if(M(e))return;let n=await e.json();n.success?b(n.students||[]):A(n.message||`Failed to load students`)}catch(e){console.error(`Students error:`,e),A(`Failed to connect to backend`)}},ne=async()=>{let t=e||localStorage.getItem(`authToken`);if(t)try{let e=await fetch(`${Ce}/api/classes?schoolId=${we}`,{headers:{Authorization:`Bearer ${t}`}});if(M(e))return;let n=await e.json();n.success?S(n.classes||[]):A(n.message||`Failed to load classes`)}catch(e){console.error(`Classes error:`,e),A(`Failed to connect to backend`)}},R=async()=>{if(i?.role&&i.role!==`SUPER_ADMIN`)return;let t=e||localStorage.getItem(`authToken`);if(t)try{let e=await fetch(`${Ce}/api/users?schoolId=${we}`,{headers:{Authorization:`Bearer ${t}`}});if(M(e))return;let n=await e.json();if(n.success){let e=(n.users||[]).filter(e=>e.role===`TEACHER`);w(e)}else A(n.message||`Failed to load teachers`)}catch(e){console.error(`Teachers error:`,e),A(`Failed to connect to backend`)}};(0,l.useEffect)(()=>{(async()=>{let e=localStorage.getItem(`authToken`);if(!e){r(!1);return}try{let n=await fetch(`${Ce}/api/auth/me`,{headers:{Authorization:`Bearer ${e}`}});if(!n.ok){localStorage.removeItem(`authToken`),localStorage.removeItem(`user`),t(``),a(null),r(!1);return}let i=await n.json();i.success&&(localStorage.setItem(`user`,JSON.stringify(i.user)),t(e),a(i.user),r(!0),v(xe(i.user?.role)))}catch(e){console.error(`Session verification error:`,e)}})()},[]),(0,l.useEffect)(()=>{n&&e&&(I(),te(),ne(),i?.role===`SUPER_ADMIN`&&R())},[n,e,i?.role]);let z=e=>{if(!ye(j,e)){A(`You do not have permission to access this page.`);return}v(e),A(``),e===`dashboard`&&(I(),te(),ne(),j===`SUPER_ADMIN`&&R()),e===`students`&&(te(),ne()),e===`classes`&&(ne(),j===`SUPER_ADMIN`&&R()),e===`teachers`&&R(),e===`settings`&&I()},ie=`

        * {
            box-sizing: border-box;
        }


        .app-shell {
            min-height: 100vh;

            background:
                #f7f9fc;

            color:
                #172033;

            font-family:
                Inter,
                ui-sans-serif,
                system-ui,
                -apple-system,
                BlinkMacSystemFont,
                "Segoe UI",
                sans-serif;
        }


        /* ================================================
           LOGIN ANIMATION
        ================================================ */

        .login-page {
            min-height: 100vh;

            display: flex;

            align-items: center;

            justify-content: center;

            position: relative;

            overflow: hidden;

            padding: 24px;

            background:
                radial-gradient(
                    circle at 10% 20%,
                    rgba(
                        37,
                        99,
                        235,
                        0.13
                    ),
                    transparent 32%
                ),
                radial-gradient(
                    circle at 90% 80%,
                    rgba(
                        99,
                        102,
                        241,
                        0.12
                    ),
                    transparent 32%
                ),
                linear-gradient(
                    135deg,
                    #f8faff,
                    #eef4ff
                );
        }


        .login-wrapper {
            width: 100%;

            max-width: 430px;

            position: relative;

            z-index: 2;

            animation:
                loginEnter
                0.6s
                ease-out;
        }


        @keyframes loginEnter {

            from {
                opacity: 0;

                transform:
                    translateY(25px)
                    scale(0.98);
            }

            to {
                opacity: 1;

                transform:
                    translateY(0)
                    scale(1);
            }
        }


        .login-bg {
            position: absolute;

            border-radius: 50%;

            pointer-events: none;

            animation:
                floatAnimation
                8s
                ease-in-out
                infinite;
        }


        .login-bg.one {
            width: 280px;
            height: 280px;

            top: -100px;
            left: -80px;

            background:
                rgba(
                    37,
                    99,
                    235,
                    0.07
                );
        }


        .login-bg.two {
            width: 360px;
            height: 360px;

            right: -140px;
            bottom: -140px;

            background:
                rgba(
                    79,
                    70,
                    229,
                    0.07
                );

            animation-delay:
                -3s;
        }


        @keyframes floatAnimation {

            0%,
            100% {
                transform:
                    translate(
                        0,
                        0
                    );
            }

            50% {
                transform:
                    translate(
                        20px,
                        -15px
                    );
            }
        }


        .login-brand {
            text-align: center;

            margin-bottom: 22px;
        }


        .login-logo {
            width: 64px;
            height: 64px;

            display: flex;

            align-items: center;

            justify-content: center;

            margin:
                0 auto 13px;

            border-radius: 18px;

            background:
                linear-gradient(
                    135deg,
                    #2563eb,
                    #4f46e5
                );

            color:
                #ffffff;

            font-weight:
                900;

            font-size:
                18px;

            box-shadow:
                0 14px 30px
                rgba(
                    37,
                    99,
                    235,
                    0.24
                );

            animation:
                logoPulse
                3s
                ease-in-out
                infinite;
        }


        @keyframes logoPulse {

            0%,
            100% {
                transform:
                    translateY(0);
            }

            50% {
                transform:
                    translateY(-3px);
            }
        }


        .login-title {
            margin: 0;

            color:
                #172033;

            font-size:
                27px;

            font-weight:
                850;
        }


        .login-subtitle {
            margin:
                7px 0 0;

            color:
                #7d899b;

            font-size:
                12px;
        }


        .login-card {
            padding:
                32px;

            border:
                1px solid
                rgba(
                    255,
                    255,
                    255,
                    0.9
                );

            border-radius:
                20px;

            background:
                rgba(
                    255,
                    255,
                    255,
                    0.95
                );

            box-shadow:
                0 25px 60px
                rgba(
                    31,
                    41,
                    55,
                    0.10
                );

            backdrop-filter:
                blur(12px);
        }


        .login-head h2 {
            margin: 0;

            color:
                #182235;

            font-size:
                21px;
        }


        .login-head p {
            margin:
                7px 0 23px;

            color:
                #8993a4;

            font-size:
                12px;

            line-height:
                1.5;
        }


        .login-field {
            margin-bottom:
                17px;
        }


        .login-label {
            display:
                block;

            margin-bottom:
                7px;

            color:
                #59667a;

            font-size:
                11px;

            font-weight:
                800;
        }


        .login-input {
            width: 100%;

            height: 47px;

            padding:
                0 13px;

            border:
                1px solid
                #dfe5ee;

            border-radius:
                10px;

            outline:
                none;

            background:
                #ffffff;

            color:
                #263247;

            font-size:
                13px;

            transition:
                0.2s ease;
        }


        .login-input:focus {
            border-color:
                #5d8ff0;

            box-shadow:
                0 0 0 4px
                rgba(
                    37,
                    99,
                    235,
                    0.09
                );

            transform:
                translateY(-1px);
        }


        .login-button {
            width: 100%;

            height: 48px;

            border: 0;

            border-radius:
                10px;

            background:
                linear-gradient(
                    135deg,
                    #2563eb,
                    #4f46e5
                );

            color:
                #ffffff;

            font-size:
                13px;

            font-weight:
                800;

            cursor:
                pointer;

            box-shadow:
                0 10px 22px
                rgba(
                    37,
                    99,
                    235,
                    0.20
                );

            transition:
                0.18s ease;
        }


        .login-button:hover:not(:disabled) {
            transform:
                translateY(-2px);

            box-shadow:
                0 14px 27px
                rgba(
                    37,
                    99,
                    235,
                    0.28
                );
        }


        .login-button:disabled {
            opacity:
                0.65;

            cursor:
                not-allowed;
        }


        .login-error {
            margin-bottom:
                15px;

            padding:
                11px 12px;

            border:
                1px solid
                #ffd5db;

            border-radius:
                9px;

            background:
                #fff1f2;

            color:
                #be123c;

            font-size:
                11px;

            font-weight:
                700;

            animation:
                errorEnter
                0.25s
                ease-out;
        }


        @keyframes errorEnter {

            from {
                opacity: 0;

                transform:
                    translateY(-5px);
            }

            to {
                opacity: 1;

                transform:
                    translateY(0);
            }
        }


        /* ================================================
           APP HEADER
        ================================================ */

        .app-header {
            min-height:
                82px;

            display:
                flex;

            align-items:
                center;

            justify-content:
                space-between;

            gap:
                20px;

            padding:
                0 28px;

            background:
                #ffffff;

            border-bottom:
                1px solid
                #e8edf4;

            position:
                sticky;

            top:
                0;

            z-index:
                20;
        }


        .brand-area {
            display:
                flex;

            align-items:
                center;

            gap:
                14px;
        }


        .brand-logo {
            width:
                52px;

            height:
                52px;

            display:
                flex;

            align-items:
                center;

            justify-content:
                center;

            border-radius:
                16px;

            background:
                linear-gradient(
                    135deg,
                    #2563eb,
                    #4f46e5
                );

            color:
                #ffffff;

            font-size:
                15px;

            font-weight:
                900;

            box-shadow:
                0 10px 25px
                rgba(
                    37,
                    99,
                    235,
                    0.18
                );
        }


        .brand-title {
            margin:
                0;

            color:
                #182235;

            font-size:
                20px;

            font-weight:
                850;
        }


        .brand-subtitle {
            margin:
                4px 0 0;

            color:
                #8a95a7;

            font-size:
                11px;
        }


        .user-area {
            display:
                flex;

            align-items:
                center;

            gap:
                12px;
        }


        .user-card {
            display:
                flex;

            align-items:
                center;

            gap:
                10px;

            padding:
                7px 12px;

            border:
                1px solid
                #e5eaf2;

            border-radius:
                14px;

            background:
                #f8faff;
        }


        .user-avatar {
            width:
                38px;

            height:
                38px;

            display:
                flex;

            align-items:
                center;

            justify-content:
                center;

            border-radius:
                11px;

            background:
                #e9efff;

            color:
                #2447bd;

            font-size:
                13px;

            font-weight:
                900;
        }


        .user-name {
            margin:
                0;

            color:
                #263247;

            font-size:
                12px;

            font-weight:
                800;
        }


        .user-role {
            margin:
                3px 0 0;

            color:
                #8b96a8;

            font-size:
                10px;
        }


        .logout-button {
            height:
                42px;

            padding:
                0 17px;

            border:
                1px solid
                #dfe5ee;

            border-radius:
                10px;

            background:
                #ffffff;

            color:
                #334155;

            font-size:
                12px;

            font-weight:
                800;

            cursor:
                pointer;

            transition:
                0.18s ease;
        }


        .logout-button:hover {
            background:
                #f8fafc;

            transform:
                translateY(-1px);
        }


        /* ================================================
           SCHOOL STRIP
        ================================================ */

        .school-strip {
            display:
                grid;

            grid-template-columns:
                repeat(
                    4,
                    minmax(
                        0,
                        1fr
                    )
                );

            background:
                #ffffff;

            border-bottom:
                1px solid
                #e8edf4;
        }


        .school-item {
            padding:
                18px 20px;

            text-align:
                center;

            border-right:
                1px solid
                #e8edf4;
        }


        .school-item:last-child {
            border-right:
                none;
        }


        .school-label {
            margin:
                0 0 8px;

            color:
                #95a0b2;

            font-size:
                9px;

            font-weight:
                900;

            text-transform:
                uppercase;

            letter-spacing:
                0.08em;
        }


        .school-value {
            margin:
                0;

            color:
                #1f2a3d;

            font-size:
                12px;

            font-weight:
                800;

            overflow:
                hidden;

            text-overflow:
                ellipsis;

            white-space:
                nowrap;
        }


        /* ================================================
           NAVIGATION
        ================================================ */

        .nav-wrapper {
            padding:
                10px 28px;

            background:
                #ffffff;

            border-bottom:
                1px solid
                #e8edf4;

            overflow-x:
                auto;
        }


        .nav-list {
            display:
                flex;

            gap:
                7px;

            min-width:
                max-content;
        }


        .nav-button {
            height:
                40px;

            display:
                inline-flex;

            align-items:
                center;

            gap:
                8px;

            padding:
                0 12px;

            border:
                1px solid
                transparent;

            border-radius:
                10px;

            background:
                transparent;

            color:
                #65738a;

            font-size:
                12px;

            font-weight:
                750;

            cursor:
                pointer;

            transition:
                0.18s ease;
        }


        .nav-button:hover {
            background:
                #f5f8ff;

            color:
                #245bd6;

            transform:
                translateY(-1px);
        }


        .nav-button.active {
            background:
                #eef4ff;

            border-color:
                #d7e4ff;

            color:
                #2563eb;
        }


        .nav-icon {
            width:
                26px;

            height:
                26px;

            display:
                inline-flex;

            align-items:
                center;

            justify-content:
                center;

            border-radius:
                8px;

            background:
                #f1f4f8;

            color:
                #718096;

            font-size:
                10px;

            font-weight:
                900;
        }


        .nav-button.active
        .nav-icon {
            background:
                #dbeafe;

            color:
                #1d4ed8;
        }


        /* ================================================
           CONTENT
        ================================================ */

        .content-area {
            margin:
                24px 28px 40px;
        }


        .module-container {
            width:
                100%;
        }


        /* ================================================
           PAGE ANIMATION
        ================================================ */

        .page-animation {
            width:
                100%;

            animation:
                pageEnter
                0.35s
                ease-out;
        }


        @keyframes pageEnter {

            from {
                opacity:
                    0;

                transform:
                    translateY(10px);
            }

            to {
                opacity:
                    1;

                transform:
                    translateY(0);
            }
        }


        /* ================================================
           INNER SECTION ANIMATION
        ================================================ */

        .page-animation > * {
            animation:
                sectionEnter
                0.4s
                ease-out;
        }


        @keyframes sectionEnter {

            from {
                opacity:
                    0.4;

                transform:
                    translateY(5px);
            }

            to {
                opacity:
                    1;

                transform:
                    translateY(0);
            }
        }


        /* ================================================
           CARDS
        ================================================ */

        .page-animation [class*="card"],
        .page-animation [class*="Card"] {
            transition:
                transform
                0.2s ease,
                box-shadow
                0.2s ease;
        }


        .page-animation
        [class*="card"]:hover,
        .page-animation
        [class*="Card"]:hover {
            transform:
                translateY(-2px);

            box-shadow:
                0 8px 24px
                rgba(
                    31,
                    41,
                    55,
                    0.08
                );
        }


        /* ================================================
           BUTTONS
        ================================================ */

        .page-animation button {
            transition:
                transform
                0.15s ease,
                box-shadow
                0.15s ease;
        }


        .page-animation
        button:hover:not(:disabled) {
            transform:
                translateY(-1px);
        }


        .page-animation
        button:active:not(:disabled) {
            transform:
                translateY(0);
        }


        /* ================================================
           INPUTS
        ================================================ */

        .page-animation input,
        .page-animation select,
        .page-animation textarea {
            transition:
                border-color
                0.18s ease,
                box-shadow
                0.18s ease;
        }


        .page-animation
        input:focus,
        .page-animation
        select:focus,
        .page-animation
        textarea:focus {
            outline:
                none;

            box-shadow:
                0 0 0 3px
                rgba(
                    37,
                    99,
                    235,
                    0.08
                );
        }


        /* ================================================
           MESSAGE
        ================================================ */

        .app-message {
            margin-bottom:
                18px;

            padding:
                12px 15px;

            border:
                1px solid
                #ffd5db;

            border-radius:
                10px;

            background:
                #fff1f2;

            color:
                #be123c;

            font-size:
                12px;

            font-weight:
                700;

            animation:
                messageEnter
                0.25s
                ease-out;
        }


        @keyframes messageEnter {

            from {
                opacity:
                    0;

                transform:
                    translateY(-5px);
            }

            to {
                opacity:
                    1;

                transform:
                    translateY(0);
            }
        }


        /* ================================================
           MOBILE
        ================================================ */

        @media (max-width: 900px) {

            .app-header {
                padding:
                    0 18px;
            }


            .school-strip {
                grid-template-columns:
                    repeat(
                        2,
                        minmax(
                            0,
                            1fr
                        )
                    );
            }


            .nav-wrapper {
                padding:
                    10px 18px;
            }


            .content-area {
                margin:
                    20px 18px 32px;
            }

        }


        @media (max-width: 620px) {

            .app-header {
                min-height:
                    70px;

                padding:
                    0 12px;
            }


            .brand-logo {
                width:
                    44px;

                height:
                    44px;
            }


            .brand-title {
                font-size:
                    16px;
            }


            .brand-subtitle {
                display:
                    none;
            }


            .user-info {
                display:
                    none;
            }


            .school-strip {
                grid-template-columns:
                    1fr;
            }


            .school-item {
                border-right:
                    none;

                border-bottom:
                    1px solid
                    #e8edf4;
            }


            .school-item:last-child {
                border-bottom:
                    none;
            }


            .content-area {
                margin:
                    16px 12px 28px;
            }

        }


        /* ================================================
           REDUCED MOTION
        ================================================ */

        @media (
            prefers-reduced-motion: reduce
        ) {

            .page-animation,
            .page-animation > *,
            .login-wrapper,
            .login-bg,
            .login-logo,
            .login-error {
                animation:
                    none !important;
            }


            .page-animation button,
            .page-animation
            [class*="card"],
            .page-animation
            [class*="Card"] {
                transition:
                    none !important;
            }

        }

    `;return n?(0,f.jsxs)(`div`,{className:`app-shell`,children:[(0,f.jsx)(`style`,{children:ie}),(0,f.jsxs)(`header`,{className:`app-header`,children:[(0,f.jsxs)(`div`,{className:`brand-area`,children:[(0,f.jsx)(`div`,{className:`brand-logo`,children:`VA`}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h1`,{className:`brand-title`,children:`Verix Attendance System`}),(0,f.jsx)(`p`,{className:`brand-subtitle`,children:`Attendance Management Portal`})]})]}),(0,f.jsxs)(`div`,{className:`user-area`,children:[(0,f.jsxs)(`div`,{className:`user-card`,children:[(0,f.jsx)(`div`,{className:`user-avatar`,children:(i?.name||`U`).trim().charAt(0).toUpperCase()}),(0,f.jsxs)(`div`,{className:`user-info`,children:[(0,f.jsx)(`p`,{className:`user-name`,children:i?.name||`User`}),(0,f.jsx)(`p`,{className:`user-role`,children:Se(j)})]})]}),(0,f.jsx)(`button`,{className:`logout-button`,onClick:F,children:`Logout`})]})]}),(0,f.jsxs)(`section`,{className:`school-strip`,children:[(0,f.jsxs)(`div`,{className:`school-item`,children:[(0,f.jsx)(`p`,{className:`school-label`,children:`School`}),(0,f.jsx)(`p`,{className:`school-value`,title:T?.name||`-`,children:T?.name||`-`})]}),(0,f.jsxs)(`div`,{className:`school-item`,children:[(0,f.jsx)(`p`,{className:`school-label`,children:`Address`}),(0,f.jsx)(`p`,{className:`school-value`,title:T?.address||`-`,children:T?.address||`-`})]}),(0,f.jsxs)(`div`,{className:`school-item`,children:[(0,f.jsx)(`p`,{className:`school-label`,children:`Phone`}),(0,f.jsx)(`p`,{className:`school-value`,children:T?.phone||`-`})]}),(0,f.jsxs)(`div`,{className:`school-item`,children:[(0,f.jsx)(`p`,{className:`school-label`,children:`Email`}),(0,f.jsx)(`p`,{className:`school-value`,title:T?.email||`-`,children:T?.email||`-`})]})]}),(0,f.jsx)(`nav`,{className:`nav-wrapper`,children:(0,f.jsx)(`div`,{className:`nav-list`,children:Te.map(e=>ye(j,e.id)?(0,f.jsxs)(`button`,{className:`nav-button ${_===e.id?`active`:``}`,onClick:()=>z(e.id),children:[(0,f.jsx)(`span`,{className:`nav-icon`,children:e.icon}),(0,f.jsx)(`span`,{children:e.label})]},e.id):null)})}),(0,f.jsxs)(`main`,{className:`content-area`,children:[O&&(0,f.jsx)(`div`,{className:`app-message`,children:O}),(0,f.jsxs)(`div`,{className:`module-container`,children:[_===`dashboard`&&ye(j,`dashboard`)&&(0,f.jsx)(`div`,{className:`page-animation`,children:(0,f.jsx)(h,{authToken:e,students:y,classes:x,teachers:C,school:T})},`dashboard`),_===`students`&&ye(j,`students`)&&(0,f.jsx)(`div`,{className:`page-animation`,children:(0,f.jsx)(N,{authToken:e,classes:x})},`students`),_===`classes`&&ye(j,`classes`)&&(0,f.jsx)(`div`,{className:`page-animation`,children:(0,f.jsx)(oe,{authToken:e,teachers:C})},`classes`),_===`teachers`&&ye(j,`teachers`)&&(0,f.jsx)(`div`,{className:`page-animation`,children:(0,f.jsx)(L,{authToken:e})},`teachers`),_===`attendance`&&ye(j,`attendance`)&&(0,f.jsx)(`div`,{className:`page-animation`,children:(0,f.jsx)(E,{})},`attendance`),_===`attendance-history`&&ye(j,`attendance-history`)&&(0,f.jsx)(`div`,{className:`page-animation`,children:(0,f.jsx)(ee,{authToken:e,classes:x,students:y})},`attendance-history`),_===`parents`&&ye(j,`parents`)&&(0,f.jsx)(`div`,{className:`page-animation`,children:(0,f.jsx)(re,{authToken:e,students:y})},`parents`),_===`notifications`&&ye(j,`notifications`)&&(0,f.jsx)(`div`,{className:`page-animation`,children:(0,f.jsx)(k,{})},`notifications`),_===`ai-calls`&&ye(j,`ai-calls`)&&(0,f.jsx)(`div`,{className:`page-animation`,children:renderAiCalls?renderAiCalls():null},`ai-calls`),_===`reports`&&ye(j,`reports`)&&(0,f.jsx)(`div`,{className:`page-animation`,children:(0,f.jsx)(he,{authToken:e,classes:x,students:y})},`reports`),_===`settings`&&ye(j,`settings`)&&(0,f.jsx)(`div`,{className:`page-animation`,children:(0,f.jsx)(_e,{authToken:e,currentUser:i})},`settings`)]})]})]}):(0,f.jsxs)(`div`,{className:`login-page`,children:[(0,f.jsx)(`style`,{children:ie}),(0,f.jsx)(`div`,{className:`login-bg one`}),(0,f.jsx)(`div`,{className:`login-bg two`}),(0,f.jsxs)(`div`,{className:`login-wrapper`,children:[(0,f.jsxs)(`div`,{className:`login-brand`,children:[(0,f.jsx)(`div`,{className:`login-logo`,children:`VA`}),(0,f.jsx)(`h1`,{className:`login-title`,children:`Verix Attendance System`}),(0,f.jsx)(`p`,{className:`login-subtitle`,children:`Attendance Management Portal`})]}),(0,f.jsxs)(`div`,{className:`login-card`,children:[(0,f.jsxs)(`div`,{className:`login-head`,children:[(0,f.jsx)(`h2`,{children:`Welcome back`}),(0,f.jsx)(`p`,{children:`Sign in to manage your school's attendance system.`})]}),(0,f.jsxs)(`form`,{onSubmit:e=>{e.preventDefault(),P()},children:[(0,f.jsxs)(`div`,{className:`login-field`,children:[(0,f.jsx)(`label`,{className:`login-label`,children:`Email Address`}),(0,f.jsx)(`input`,{className:`login-input`,type:`text`,placeholder:`admin@direct or verixverix01@gmail.com`,value:o,onChange:e=>s(e.target.value),autoComplete:`username`,autoFocus:!0})]}),(0,f.jsxs)(`div`,{className:`login-field`,children:[(0,f.jsx)(`label`,{className:`login-label`,children:`Password`}),(0,f.jsx)(`input`,{className:`login-input`,type:`password`,placeholder:`Enter your password`,value:c,onChange:e=>u(e.target.value),autoComplete:`current-password`})]}),d&&(0,f.jsx)(`div`,{className:`login-error`,children:d}),(0,f.jsx)(`button`,{className:`login-button`,type:`submit`,disabled:m,children:m?`Signing in...`:`Sign In →`}),(0,f.jsxs)(`div`,{style:{marginTop:`14px`,paddingTop:`12px`,borderTop:`1px solid #e8edf4`,display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,f.jsx)(`div`,{style:{fontSize:`11px`,fontWeight:800,color:`#64748b`,textTransform:`uppercase`,letterSpacing:`0.05em`},children:`Quick Principal / Admin Login`}),(0,f.jsxs)(`div`,{style:{display:`flex`,gap:`8px`,flexWrap:`wrap`},children:[(0,f.jsx)(`button`,{type:`button`,onClick:()=>{s(`admin@direct`);u(`Verix@01`);},style:{flex:1,padding:`8px 10px`,borderRadius:`8px`,border:`1px solid #bfdbfe`,background:`#eff6ff`,color:`#1d4ed8`,fontSize:`11px`,fontWeight:800,cursor:`pointer`},children:`Fill Principal (admin@direct)`}),(0,f.jsx)(`button`,{type:`button`,onClick:()=>{s(`verixverix01@gmail.com`);u(`Verix@01`);},style:{flex:1,padding:`8px 10px`,borderRadius:`8px`,border:`1px solid #e2e8f0`,background:`#f8fafc`,color:`#334155`,fontSize:`11px`,fontWeight:700,cursor:`pointer`},children:`Fill Super Admin`})]})]})]})]})]})]})}
export default Ee;
