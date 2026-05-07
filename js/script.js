// 숭신고 교육과정 박람회 선택 과목 안내 웹페이지
// 현재는 정적 페이지 구조입니다. 필요하면 이 파일에 추적 코드나 애니메이션을 추가할 수 있습니다.
document.querySelectorAll('a[href^="#"]').forEach((link)=>{
  link.addEventListener('click',(e)=>{
    const id=link.getAttribute('href');
    const target=document.querySelector(id);
    if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth', block:'start'}); }
  });
});
