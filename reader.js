(()=>{const b=document.getElementById('toggle-notes');if(!b)return;const article=document.querySelector('.chapter-content');if(!article)return;b.addEventListener('click',()=>{const hide=article.classList.toggle('notes-hidden');b.setAttribute('aria-pressed',String(hide));b.textContent=hide?'別訳・翻訳注も表示':'翻訳本文のみ';});})();
// 共通ヘッダーとパンくずの移行。章本文・翻訳注には触れません。
(()=>{
  const oldName='新約聖書 直訳・多義訳 オンライン', newName='聖書直訳・多義訳オンライン';
  const brand=document.querySelector('.site-header .brand');
  const legacy=brand && brand.textContent.trim()===oldName;
  if(!legacy)return;
  brand.textContent=newName;
  const tagline=document.querySelector('.site-header .tagline');
  if(tagline)tagline.textContent='原語から、聖書のことばを深く読む。';
  document.title=document.title.replace(oldName,newName);
  const nav=document.querySelector('.site-header nav');
  if(nav&&!nav.querySelector('a[href="/new-testament.html"]')){
    const first=nav.querySelector('a[href="/"]');
    const newLinks=[['/old-testament.html','旧約聖書'],['/new-testament.html','新約聖書']];
    if(first){let cursor=first;for(const [href,label] of newLinks){const link=document.createElement('a');link.href=href;link.textContent=label;cursor.after(link);cursor=link;}}
  }
  // 旧ページの「聖書目次」パンくずを新約目次へ連結。
  const crumb=document.querySelector('.crumb a[href="/"]');
  if(crumb && /聖書目次/.test(crumb.textContent)){
    const route=location.pathname.replace(/^\//,'').replace(/\.html$/,'');
    if(/^[a-z0-9]+-(toc|[0-9]+)$/.test(route)){
      const otSlugs=new Set('genesis exodus leviticus numbers deuteronomy joshua judges ruth 1samuel 2samuel 1kings 2kings 1chronicles 2chronicles ezra nehemiah esther job psalms proverbs ecclesiastes songofsolomon isaiah jeremiah lamentations ezekiel daniel hosea joel amos obadiah jonah micah nahum habakkuk zephaniah haggai zechariah malachi'.split(' '));
      const slug=route.replace(/-(toc|[0-9]+)$/,'');
      crumb.href=otSlugs.has(slug)?'/old-testament.html':'/new-testament.html';
      crumb.textContent=otSlugs.has(slug)?'旧約聖書目次':'新約聖書目次';
    }
  }
})();
