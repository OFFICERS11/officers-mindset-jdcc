// CHANGE THESE TWO VALUES
const UPI_ID="9325853845@axl";
const FREE_ACCESS_CODE="JDCC79OM";
const upi=document.getElementById("upi");
if(upi) upi.href="upi://pay?pa="+encodeURIComponent(UPI_ID)+"&pn=OFFICERS%20MINDSET&am=79&cu=INR&tn=JDCC%20Clerk%20Notes";
document.getElementById("loginForm").addEventListener("submit",e=>{e.preventDefault();const n=document.getElementById("name").value.trim(),c=document.getElementById("code").value.trim();if(c===FREE_ACCESS_CODE){sessionStorage.setItem("om_student",n);location.href="notes.html"}else{const m=document.getElementById("msg");m.className="error";m.textContent="Access Code चुकीचा आहे."}});
