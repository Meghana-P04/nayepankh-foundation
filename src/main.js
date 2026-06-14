import './style.css'

document.querySelector('#app').innerHTML = `
<header>

<nav>

<div class="logo">

<img
src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,fit=crop,q=95/YKbL494Mv8Ip3qgy/logo-AVLW2LLWZkI8v845.png"
alt="NayePankh Foundation"
/>


</div>

<ul class="nav-links">
<li><a href="#home">Home</a></li>
<li><a href="#about">About</a></li>
<li><a href="#impact">Impact</a></li>
<li><a href="#programs">Programs</a></li>
<li><a href="#donate">Donate</a></li>
<li><a href="#contact">Contact</a></li>
</ul>

<button id="theme-btn">
  <i class="fa-solid fa-sun"></i>
</button>

</nav>

</header>

<section id="home" class="hero">

<div class="hero-content">

<h1>Giving Wings To Dreams</h1>

<p>
Together we support children, empower families, care for the elderly, and strengthen communities through meaningful initiatives that create lasting social impact.
</p>

<a href="#donate" class="btn">
Donate Now
</a>

</div>

</section>

<section id="about" class="section reveal">

<h2>About NayePankh Foundation</h2>

<p class="section-text">
NayePankh Foundation is a government-registered NGO committed to transforming lives through education, healthcare, and community welfare initiatives. We believe every child deserves the opportunity to learn, grow, and dream without limitations. Having impacted over 2 lakh lives, our mission is to bring hope, dignity, and opportunity to underserved communities across India. Together, we are building a future where compassion creates lasting change.
</p>

<div class="slider">

<div class="slide-track">

<img src="/gallery1.png" alt="">
<img src="/gallery2.png" alt="">
<img src="/gallery3.png" alt="">
<img src="/gallery4.png" alt="">
<img src="/gallery5.png" alt="">

<img src="/gallery1.png" alt="">
<img src="/gallery2.png" alt="">
<img src="/gallery3.png" alt="">
<img src="/gallery4.png" alt="">
<img src="/gallery5.png" alt="">

</div>

</div>

</section>

<section id="impact" class="section reveal">

<h2>Our Impact</h2>
<p class="impact-text">
NayePankh Foundation has worked tirelessly
to uplift underprivileged communities through education,
healthcare, food distribution, clothing drives and hygiene
awareness initiatives. With the support of passionate youth
volunteers, the organization continues to create meaningful
change across multiple cities in India.
</p>

<div class="stats">

<div class="card">
  <h3>2,00,000+</h3>
  <p>Lives Impacted</p>
</div>

<div class="card">
  <h3>1000+</h3>
  <p>Youth Volunteers</p>
</div>

<div class="card">
  <h3>5000+</h3>
  <p>Food Packets Distributed</p>
</div>

<div class="card">
  <h3>3000+</h3>
  <p>Clothes Donated</p>
</div>

<div class="card">
  <h3>2021</h3>
  <p>Founded</p>
</div>

<div class="card">
  <h3>80G & 12A</h3>
  <p>Registered NGO</p>
</div>

</div>


<section class="section reveal">

  <h2>Impact In Action</h2>

  <p class="section-text">
    Every smile, every initiative, and every success story reflects
    our commitment to creating meaningful change in communities.
  </p>

  <div class="impact-slider">

    <div class="impact-track">

      <div class="impact-card">
        <img src="/impact1.png" alt="">
        <h3>Youth Volunteers</h3>
      </div>

      <div class="impact-card">
        <img src="/impact2.png" alt="">
        <h3>Volunteer Activities</h3>
      </div>

      <div class="impact-card">
        <img src="/impact3.png" alt="">
        <h3>Community Welfare</h3>
      </div>

      <div class="impact-card">
        <img src="/impact4.png" alt="">
        <h3>Food Distribution</h3>
      </div>

      <div class="impact-card">
        <img src="/impact5.png" alt="">
        <h3>Women Empowerment</h3>
      </div>

      <div class="impact-card">
        <img src="/impact6.png" alt="">
        <h3>HealthCare Support</h3>
      </div>

      <!-- Duplicate for smooth infinite scroll -->

      <div class="impact-card">
        <img src="/impact1.png" alt="">
        <h3>Education Drive</h3>
      </div>

      <div class="impact-card">
        <img src="/impact2.png" alt="">
        <h3>Food Distribution</h3>
      </div>

      <div class="impact-card">
        <img src="/impact3.png" alt="">
        <h3>Community Welfare</h3>
      </div>

      <div class="impact-card">
        <img src="/impact4.png" alt="">
        <h3>Volunteer Activities</h3>
      </div>

      <div class="impact-card">
        <img src="/impact5.png" alt="">
        <h3>Healthcare Support</h3>
      </div>

      <div class="impact-card">
        <img src="/impact6.png" alt="">
        <h3>Women Empowerment</h3>
      </div>

    </div>

  </div>

</section>


</section>

<section id="programs" class="section reveal">

<h2>Our Programs</h2>

<div class="programs">

<div class="card">
<i class="fas fa-book"></i>
<h3>Education</h3>
<p>
Creating quality learning opportunities for children.
</p>
</div>

<div class="card">
<i class="fas fa-heart"></i>
<h3>Healthcare</h3>
<p>
Promoting wellness and better health access.
</p>
</div>

<div class="card">
<i class="fas fa-users"></i>
<h3>Community Support</h3>
<p>
Building stronger and self-sustaining communities.
</p>
</div>

</div>

</section>
<section class="section volunteer reveal">

<h2>Join The NayePankh Family</h2>

<p>
Be a part of a movement dedicated to creating hope,
empowering communities, and transforming lives through
education, healthcare, and social welfare initiatives.
</p>

<a href="#contact" class="btn">
Become A Volunteer
</a>

</section>

<section id="donate" class="section donate reveal">

<h2>Support Our Mission</h2>

<p>
Your support has the power to turn dreams into reality.
By contributing today, you help provide education,
healthcare, and essential resources to underprivileged
children and communities. Together, we can create a
future where every child has the opportunity to thrive.

Your generosity can bring hope where it is needed most,
open doors to new opportunities, and inspire brighter
tomorrows. Every contribution, no matter the size,
helps us create lasting change and make a meaningful
difference in the lives of countless children and families.
</p>

<div class="donation-box">

<input
type="number"
id="amount"
placeholder="Enter Amount ₹"
/>

<button id="donate-btn">
Donate
</button>

</div>
<section class="section rupee-movement reveal">

<h2>₹1 Movement</h2>

<p class="section-text">
A single rupee may seem small, but together thousands of
small contributions can create a meaningful impact.
Support education, healthcare, and community welfare —
because every rupee counts.
</p>

<div class="impact-counter-box">

<h3>Total Community Contribution</h3>

<div class="money-counter">
₹ <span id="community-total">25000</span>
</div>

<p class="small-text">
Imagine the difference if every visitor contributed just ₹1.
</p>

<div class="donate-options">

<button class="mini-donate" data-amount="1">
Donate ₹1
</button>

<button class="mini-donate" data-amount="5">
Donate ₹5
</button>

<button class="mini-donate" data-amount="10">
Donate ₹10
</button>

</div>

<p id="thank-you-msg"></p>

</div>

</section>

</section>

<section class="section reveal">

<h2>Why Donate?</h2>

<div class="programs">

<div class="card">
<h3>Education</h3>
<p>Help provide educational resources.</p>
</div>

<div class="card">
<h3>Healthcare</h3>
<p>Support health and wellness programs.</p>
</div>

<div class="card">
<h3>Empowerment</h3>
<p>Create opportunities for a brighter future.</p>
</div>

</div>

</section>
<section class="section founder reveal">

  <div class="founder-card">
      <h2>Message From Our Founder</h2>

    <i class="fas fa-quote-left quote-icon"></i>

    <p class="founder-quote">
      "If we all do something, then together there is no problem that we cannot solve!"
    </p>

    <h3>Prashant Shukla</h3>

    <span>
      Founder & President, NayePankh Foundation
    </span>

  </div>

</section>


<section id="contact" class="section reveal">

<h2>Contact Us</h2>

<div class="contact-container">

<div class="contact-card">

<i class="fas fa-envelope"></i>
<h3>Email</h3>
<p>contact@nayepankh.com</p>

</div>

<div class="contact-card">

<i class="fas fa-phone"></i>
<h3>Phone</h3>
<p>+91 8318500748</p>

</div>

<div class="contact-card">

<i class="fas fa-location-dot"></i>
<h3>Address</h3>
<p>104A/279, P Road, Kanpur, Uttar Pradesh</p>

</div>

<div class="contact-card">

<i class="fab fa-instagram"></i>
<h3>Instagram</h3>

<p>@nayepankhfoundation</p>

<a
href="https://www.instagram.com/nayepankhfoundation/"
target="_blank"
class="social-btn"
>
Follow Us
</a>

</div>

</div>

</section>

<footer>

<div class="footer-content">

<div>
<h3>NayePankh Foundation</h3>

<p>
UP Govt. | 80G & 12A Registered NGO
</p>

</div>

<div>

<p>Email: contact@nayepankh.com</p>

<p>Phone: +91 8318500748</p>

</div>

<div>



</div>

</div>

<p class="copyright">
© 2025 NayePankh Foundation. All Rights Reserved.
</p>

</footer>
`

const themeBtn = document.getElementById('theme-btn')

themeBtn.addEventListener('click', () => {

document.body.classList.toggle('dark')

const icon = themeBtn.querySelector('i')

if(document.body.classList.contains('dark')){
  icon.classList.remove('fa-sun')
  icon.classList.add('fa-moon')
}
else{
  icon.classList.remove('fa-moon')
  icon.classList.add('fa-sun')
}

})

document
.getElementById('donate-btn')
.addEventListener('click', () => {

const amount =
document.getElementById('amount').value

if(!amount){
alert('Please enter donation amount')
return
}

alert(
`Thank you for donating ₹${amount}!`
)

})

function reveal(){

const elements =
document.querySelectorAll('.reveal')

elements.forEach((el)=>{

const top =
el.getBoundingClientRect().top

if(top < window.innerHeight - 100){

el.classList.add('active')

}

})

}

window.addEventListener('scroll', reveal)

reveal()
const totalDisplay =
document.getElementById('community-total')

const thankYou =
document.getElementById('thank-you-msg')

let total =
Number(localStorage.getItem('communityTotal')) || 25000

totalDisplay.textContent =
total.toLocaleString()

document
.querySelectorAll('.mini-donate')
.forEach(button => {

button.addEventListener('click', () => {

const amount =
Number(button.dataset.amount)

const start = total
const end = total + amount

let current = start

const animation = setInterval(() => {

current++

totalDisplay.textContent =
current.toLocaleString()

if(current >= end){

clearInterval(animation)

}

},50)

total = end

localStorage.setItem(
'communityTotal',
total
)

thankYou.textContent =
`🎉 Thank you for contributing ₹${amount}! Every rupee creates impact.`

})

})