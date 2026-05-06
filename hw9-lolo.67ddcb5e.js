let e="contacts";function t(t){localStorage.setItem(e,JSON.stringify(t))}let l=document.getElementById("list"),a=JSON.parse(localStorage.getItem(e))||[],u=null;function n(){var e;e=a,l.innerHTML="",e.forEach((e,t)=>{let a=document.createElement("div");a.innerHTML=`
      <b>${e.firstName} ${e.lastName}</b><br/>
      ${e.phone}<br/>
      ${e.email}<br/>
      <button class="edit">\u{420}\u{435}\u{434}\u{430}\u{433}\u{443}\u{432}\u{430}\u{442}\u{438}</button>
      <button class="delete">\u{412}\u{438}\u{434}\u{430}\u{43B}\u{438}\u{442}\u{438}</button>
    `,a.querySelector(".delete").onclick=()=>o(t),a.querySelector(".edit").onclick=()=>i(t),l.appendChild(a)})}function o(e){t(a=a.filter((t,l)=>l!==e)),n()}function i(e){var t;t=a[e],firstName.value=t.firstName,lastName.value=t.lastName,phone.value=t.phone,email.value=t.email,u=e}document.getElementById("contactForm").addEventListener("submit",e=>{e.preventDefault();let l={firstName:firstName.value,lastName:lastName.value,phone:phone.value,email:email.value};if(null!==u){var o,i;o=a,i=u,a=o.map((e,t)=>t===i?l:e),u=null}else a=[...a,l];t(a),document.getElementById("contactForm").reset(),n()}),n();
//# sourceMappingURL=hw9-lolo.67ddcb5e.js.map
