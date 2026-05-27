document.getElementById('messageBtn')?.addEventListener('click',function(){
  const name = prompt('Your name?','Friend')||'Friend';
  alert('Hi '+name+' — thanks for visiting Manoj\'s static page!');
});
