// const sign_in_btn = document.querySelector("#sign-in-btn");
// const sign_up_btn = document.querySelector("#sign-up-btn");
// const container = document.querySelector(".container");

// sign_up_btn.addEventListener('click', () =>{
//     container.classList.add("sign-up-mode");
// });

// sign_in_btn.addEventListener('click', () =>{
//     container.classList.remove("sign-up-mode");
// });

const sign_in_btn=document.querySelector("#sign-in-btn");
const sign_up_btn=document.querySelector("#sign-up-btn");
const container=document.querySelector(".container");

sign_up_btn.addEventListener("click",()=>{container.classList.add("sign-up-mode")});
sign_in_btn.addEventListener("click",()=>{container.classList.remove("sign-up-mode")});

const signupForm=document.querySelector(".sign-up-form");
const signinForm=document.querySelector(".sign-in-form");

signupForm.addEventListener("submit",e=>{
  e.preventDefault();
  const username=signupForm.querySelector("input[placeholder='Username']").value.trim();
  const email=signupForm.querySelector("input[placeholder='Email']").value.trim();
  const password=signupForm.querySelector("input[placeholder='Password']").value.trim();
  const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!username||!email||!password){alert("❌ Please fill all fields");return}
  if(!emailRegex.test(email)){alert("❌ Invalid email format!");return}
  localStorage.setItem("user",JSON.stringify({username,email,password}));
  alert("✅ Sign Up successful! Please login now.");
  signupForm.reset();
  container.classList.remove("sign-up-mode");
});

signinForm.addEventListener("submit",e=>{
  e.preventDefault();
  const input=signinForm.querySelector("input[placeholder='Username']").value.trim();
  const password=signinForm.querySelector("input[placeholder='Password']").value.trim();
  const savedUser=JSON.parse(localStorage.getItem("user"));
  if(!savedUser){alert("❌ No user found. Please Sign Up first!");return}
  if((input===savedUser.username||input===savedUser.email)&&password===savedUser.password){startSession(savedUser)}
  else{alert("❌ Invalid username/email or password!")}
});

function startSession(user){
  const expiry=Date.now()+60*1000;
  sessionStorage.setItem("sessionUser",JSON.stringify(user));
  sessionStorage.setItem("expiry",expiry);
  showWelcome(user.username,expiry)
}

function showWelcome(username,expiry){
  document.body.innerHTML=`
    <div style="text-align:center; padding:80px; font-family:sans-serif;">
      <h1>Welcome, ${username}!</h1>
      <p>Session expires in <span id="countdown">60</span> seconds</p>
      <button onclick="logout()" style="padding:12px 24px; margin-top:30px; background:#333; color:#fff; border:none; border-radius:6px; cursor:pointer;">Logout</button>
    </div>`;
  let countdown=document.getElementById("countdown");
  let interval=setInterval(()=>{
    let remain=Math.max(0,Math.floor((expiry-Date.now())/1000));
    countdown.textContent=remain;
    if(remain<=0){clearInterval(interval);alert("⚠️ Session expired. Please login again.");logout()}
  },1000)
}

function logout(){sessionStorage.clear();location.reload()}

window.onload=()=>{
  const user=JSON.parse(sessionStorage.getItem("sessionUser"));
  const expiry=sessionStorage.getItem("expiry");
  if(user&&expiry&&Date.now()<expiry){showWelcome(user.username,expiry)}else{sessionStorage.clear()}
};
