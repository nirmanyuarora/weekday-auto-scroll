async function scrollDivToEnd() {
    const div = document.querySelector('.MuiBox-root.css-yhnvml');
    if (!div) {
      console.log('Div not found!');
      return;
    }
  
    for (let i = 0; i < 10; i++) {
      div.scrollTop = div.scrollHeight;
      console.log(`Scroll ${i + 1} to bottom`);
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  
    console.log("✅ Finished scrolling");
  }
  
scrollDivToEnd();
