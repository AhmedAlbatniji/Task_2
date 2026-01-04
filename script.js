
const courses = [
  {id:1,name:'بناء تطبيقات Flutter متقدمة',desc:'8 أسابيع - مشاريع تطبيقية',duration:'8 أسابيع',price:'100$'},
  {id:2,name:'معالجة الصور والذكاء الاصطناعي',desc:'6 أسابيع - أساسيات و مشاريع',duration:'6 أسابيع',price:'80$'},
  {id:3,name:'تصميم جرافيكي احترافي',desc:'4 أسابيع - بناء معرض أعمال',duration:'4 أسابيع',price:'60$'},
  {id:4,name:'برنامج تدريب ميداني للطلاب',desc:'برنامج متخصص للطلبة',duration:'12 أسبوع',price:'مجاني/مدعوم'},
  {id:5,name:'فن الكود والتصاميم التفاعلية',desc:'فن الكود والتصاميم التفاعلية',duration:'5 أسابيع',price:'50$'},
  {id:6,name:'ورشة عملية: Git و GitHub',desc:'أساسيات التحكم بالإصدارات',duration:'2 أسابيع',price:'20$'}
];

// Populate courses page and booking select
const coursesList = document.getElementById('coursesList');
const courseSelect = document.getElementById('courseSelect');
function renderCourses(){
  coursesList.innerHTML = '';
  courseSelect.innerHTML = '<option value="">اختر الدورة</option>';
  courses.forEach(c=>{
    const el = document.createElement('div'); el.className='course';
    el.innerHTML = `
      <h3>${c.name}</h3>
      <p style="color:var(--muted)">${c.desc}</p>
      <div class="meta">
        <span>المدة: ${c.duration}</span>
        <span>السعر: ${c.price}</span>
      </div>
      <div style='margin-top:10px;text-align:left'>
        <button class='btn' data-id='${c.id}'>احجز الآن</button>
      </div>`;
    coursesList.appendChild(el);

    const op = document.createElement('option');
    op.value=c.id; op.textContent = c.name;
    courseSelect.appendChild(op);
  })
}
renderCourses();

// Portfolio images
const portfolioImgs = [
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1555066931-4b6f8f12b5f2?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1532619675605-9f2a6d4f2d6b?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?q=80&w=1200&auto=format&fit=crop'
];
const portfolioGrid = document.getElementById('portfolioGrid');
const portfolioFallback = 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop';
portfolioImgs.forEach(src=>{
  const img = document.createElement('img');
  img.loading = 'lazy';
  img.src = src;
  img.alt = 'مشروع برمجي من شيفرة كود';
  img.onerror = function(){
    if(this.src !== portfolioFallback) this.src = portfolioFallback;
    else this.onerror = null;
  };
  img.addEventListener('click', ()=>openImg(img.src));
  portfolioGrid.appendChild(img);
})

// Modal image
const modalImg = document.getElementById('modal-img');
const modalImgEl = document.getElementById('modalImgEl');
function openImg(src){
  modalImg.classList.add('open');
  modalImgEl.src=src;
}
document.getElementById('closeImg').addEventListener('click', ()=>modalImg.classList.remove('open'));
modalImg.addEventListener('click',(e)=>{ if(e.target===modalImg) modalImg.classList.remove('open') })

// Booking modal behavior
const modal = document.getElementById('modal-book');
document.getElementById('open-book').addEventListener('click', ()=> modal.classList.add('open'));
document.getElementById('closeBook').addEventListener('click', ()=> modal.classList.remove('open'));
modal.addEventListener('click',(e)=>{ if(e.target===modal) modal.classList.remove('open') })

// Book from course card
document.addEventListener('click', e=>{
  if(e.target.matches('.course .btn')){
    const id = e.target.dataset.id;
    courseSelect.value = id;
    modal.classList.add('open');
  }
})

// Booking form submit
const bookingForm = document.getElementById('bookingForm');
bookingForm.addEventListener('submit', e=>{
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  const courseId = +document.getElementById('courseSelect').value;

  if(!name||!phone||!email||!courseId){
    alert('الرجاء تعبئة جميع الحقول');
    return;
  }

  const course = courses.find(c=>c.id===courseId).name;
  const booking = {
    id:Date.now(),
    name,
    phone,
    email,
    course,
    created:new Date().toISOString()
  };

  const existing = JSON.parse(localStorage.getItem('shifra_bookings')||'[]');
  existing.push(booking);
  localStorage.setItem('shifra_bookings', JSON.stringify(existing));

  modal.classList.remove('open');
  bookingForm.reset();
  alert('تمّ إرسال الحجز بنجاح! سوف نتواصل معك قريباً.');
})

// Contact form
document.getElementById('contactForm').addEventListener('submit', e=>{
  e.preventDefault();
  const data = {
    name:document.getElementById('cname').value,
    email:document.getElementById('cemail').value,
    msg:document.getElementById('cmsg').value
  };

  const msgs = JSON.parse(localStorage.getItem('shifra_messages')||'[]');
  msgs.push({...data,created:new Date().toISOString()});
  localStorage.setItem('shifra_messages', JSON.stringify(msgs));

  e.target.reset();
  alert('تم إرسال رسالتك — شكراً لتواصلك معنا!');
})

// Navigation
document.querySelectorAll('a[data-page], a.btn.ghost[data-page]').forEach(a=>{
  a.addEventListener('click', e=>{
    e.preventDefault();
    const target = a.dataset.page;
    showPage(target);
  })
})
function showPage(p){
  ['home','courses','portfolio','contact'].forEach(k=>
    document.getElementById('page-'+k).style.display = (k===p? 'block': 'none')
  );
  document.querySelectorAll('nav a').forEach(a=>
    a.classList.toggle('active', a.dataset.page===p)
  );
}
showPage('home');

console.info('شيفرة كود — عدد الحجوزات المخزنة:', (JSON.parse(localStorage.getItem('shifra_bookings')||'[]')).length);
