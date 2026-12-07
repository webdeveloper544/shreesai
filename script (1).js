const menuBtn=document.getElementById('menuBtn'), navlinks=document.getElementById('navlinks');
    menuBtn.addEventListener('click',()=>navlinks.classList.toggle('open'));
    navlinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navlinks.classList.remove('open')));
    document.getElementById('year').textContent=new Date().getFullYear();
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
    document.getElementById('leadForm').addEventListener('submit',function(e){
      e.preventDefault();
      const data=new FormData(this);
      const msg=`Hello Shree Sai Digital Marketing,%0AName: ${encodeURIComponent(data.get('name'))}%0AMobile: ${encodeURIComponent(data.get('mobile'))}%0AService: ${encodeURIComponent(data.get('service')||'Not specified')}%0AMessage: ${encodeURIComponent(data.get('message')||'Please contact me.')}`;
      window.open(`https://wa.me/918208364018?text=${msg}`,'_blank','noopener');
    });
