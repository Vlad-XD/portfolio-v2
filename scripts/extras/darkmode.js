const darkmode = (function () {

  const label = "Dark Mode";
  const key = "darkmode";
  let svg = `<svg data-active="false" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#FFD369" stroke="#FFD369" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="extra"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
  const flavorText = "Toggle dark theme for website.";

  // code containing behavior that occurs upon activation of extra
  const activate = () => {
    // when activated, all extras should store a key in localStorage
    localStorage.setItem(key, key);
    
    // change root to a darkmode class
    document.querySelector(":root").classList.add("dark-mode");
  }

  // code containing behavior that occurs upon deactivation of extra
  const deactivate = () => {
    // when deactivated, all extras should remove a key in localStorage
    localStorage.removeItem(key);

    // remove dark mode class from root
    document.querySelector(":root").classList.remove("dark-mode");
  }
  
  return {label, key, svg, flavorText, activate, deactivate};
})();

export {darkmode}