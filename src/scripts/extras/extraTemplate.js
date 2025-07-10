/* template for making an extra function

name of file should be same as extra "label" property

extra file should export an object:
  {label: "",
  svg: ``,
  flavorText: "",
  activateFunction: "",
  deactivateFunction: ""}, 

*/

const extraLabel = (function () {

  const label = "My Label";
  const key = "mylabel";
  let svg = ``; 
  const flavorText = "";

  // code containing behavior that occurs upon activation of extra
  const activate = () => {
    // when activated, all extras should store a key in localStorage
    localStorage.setItem(key, key);
  }

  // code containing behavior that occurs upon deactivation of extra
  const deactivate = () => {
    // when deactivated, all extras should remove a key in localStorage
    localStorage.removeItem(key);
  }
  
  return {label, key, svg, flavorText, activate, deactivate};
})();

export {extraLabel}

