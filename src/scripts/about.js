// import css for webpack
import "../assets/fonts/Inter/inter.css";
import "../css/normalize.css";
import "../css/reset.css";
import "../css/common-styles.css";
import "../css/about-style.css";

// import extras function
import {activateExtrasFromLocal} from "./extrasData.js";

// about main code

// activate any extras that are stored in localStorage
activateExtrasFromLocal();
