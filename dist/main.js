/******/ (function() { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/components/createColorSwatches.ts":
/*!***********************************************!*\
  !*** ./src/components/createColorSwatches.ts ***!
  \***********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


// createColorSwatches.ts
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.createColorSwatches = void 0;
const handleSwatchClick_1 = __webpack_require__(/*! ./handleSwatchClick */ "./src/components/handleSwatchClick.ts");
function createColorSwatches(products, colorSwatches, productName, productPrice, productImage, buyButton) {
    const fragment = document.createDocumentFragment();
    for (const key in products) {
        if (products.hasOwnProperty(key)) {
            const product = products[key];
            const swatch = document.createElement("div");
            swatch.classList.add("color-swatch");
            swatch.setAttribute("data-key", key);
            const container = document.createElement("div");
            container.classList.add("color-swatch-container");
            const innerSwatch = document.createElement("div");
            innerSwatch.classList.add("color-swatch-inner");
            innerSwatch.style.backgroundColor = product.productColour;
            container.appendChild(innerSwatch);
            swatch.appendChild(container);
            fragment.appendChild(swatch);
        }
    }
    colorSwatches.innerHTML = "";
    colorSwatches.appendChild(fragment);
    // Use event delegation for better performance
    colorSwatches.addEventListener("click", (event) => (0, handleSwatchClick_1.handleSwatchClick)(event, products, colorSwatches, productName, productPrice, productImage, buyButton));
}
exports.createColorSwatches = createColorSwatches;


/***/ }),

/***/ "./src/components/handleSwatchClick.ts":
/*!*********************************************!*\
  !*** ./src/components/handleSwatchClick.ts ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


// handleSwatchClick.ts
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.handleSwatchClick = void 0;
const updateProductDetails_1 = __webpack_require__(/*! ./updateProductDetails */ "./src/components/updateProductDetails.ts");
const setActiveSwatch_1 = __webpack_require__(/*! ./setActiveSwatch */ "./src/components/setActiveSwatch.ts");
function handleSwatchClick(event, products, colorSwatches, productName, productPrice, productImage, buyButton) {
    var _a;
    const target = event.target;
    const key = (_a = target.closest(".color-swatch")) === null || _a === void 0 ? void 0 : _a.getAttribute("data-key");
    if (key && products[key]) {
        (0, setActiveSwatch_1.setActiveSwatch)(key, colorSwatches);
        (0, updateProductDetails_1.updateProductDetails)(products[key], productName, productPrice, productImage, buyButton);
    }
    else {
        console.warn(`Invalid product key: ${key}`);
    }
}
exports.handleSwatchClick = handleSwatchClick;


/***/ }),

/***/ "./src/components/productDisplay.ts":
/*!******************************************!*\
  !*** ./src/components/productDisplay.ts ***!
  \******************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.productDisplay = void 0;
const updateProductDetails_1 = __webpack_require__(/*! ./updateProductDetails */ "./src/components/updateProductDetails.ts");
const renderEmptyState_1 = __webpack_require__(/*! ./renderEmptyState */ "./src/components/renderEmptyState.ts");
const createColorSwatches_1 = __webpack_require__(/*! ./createColorSwatches */ "./src/components/createColorSwatches.ts");
const setActiveSwatch_1 = __webpack_require__(/*! ./setActiveSwatch */ "./src/components/setActiveSwatch.ts");
function productDisplay(productDetailsSelector, products) {
    const productDetails = document.querySelector(productDetailsSelector);
    const colorSwatches = productDetails.querySelector(".color-swatches");
    if (Object.keys(products).length === 0) {
        (0, renderEmptyState_1.renderEmptyState)(productDetails, colorSwatches);
        return;
    }
    const currentProductKey = Object.keys(products)[0];
    initProductDisplay(products, currentProductKey, productDetails.querySelector(".product-details__name"), productDetails.querySelector(".product-details__price"), productDetails.querySelector(".product-details__image"), productDetails.querySelector(".button"), colorSwatches);
}
exports.productDisplay = productDisplay;
function initProductDisplay(products, currentProductKey, productName, productPrice, productImage, buyButton, colorSwatches) {
    (0, createColorSwatches_1.createColorSwatches)(products, colorSwatches, productName, productPrice, productImage, buyButton);
    (0, setActiveSwatch_1.setActiveSwatch)(currentProductKey, colorSwatches);
    (0, updateProductDetails_1.updateProductDetails)(products[currentProductKey], productName, productPrice, productImage, buyButton);
}


/***/ }),

/***/ "./src/components/renderEmptyState.ts":
/*!********************************************!*\
  !*** ./src/components/renderEmptyState.ts ***!
  \********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.renderEmptyState = void 0;
const updateProductDetails_1 = __webpack_require__(/*! ./updateProductDetails */ "./src/components/updateProductDetails.ts");
function renderEmptyState(productDetails, colorSwatches) {
    const productName = productDetails.querySelector(".product-details__name");
    const productPrice = productDetails.querySelector(".product-details__price");
    const productImage = productDetails.querySelector(".product-details__image");
    const buyButton = productDetails.querySelector(".button");
    // Call updateProductDetails with null to clear the details
    (0, updateProductDetails_1.updateProductDetails)(null, productName, productPrice, productImage, buyButton);
    // Clear color swatches
    colorSwatches.innerHTML = "";
}
exports.renderEmptyState = renderEmptyState;


/***/ }),

/***/ "./src/components/setActiveSwatch.ts":
/*!*******************************************!*\
  !*** ./src/components/setActiveSwatch.ts ***!
  \*******************************************/
/***/ (function(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.setActiveSwatch = void 0;
function setActiveSwatch(activeKey, colorSwatches) {
    const swatches = colorSwatches.querySelectorAll(".color-swatch");
    swatches.forEach((swatch) => {
        const key = swatch.getAttribute("data-key");
        swatch.classList.toggle("active", key === activeKey);
    });
}
exports.setActiveSwatch = setActiveSwatch;


/***/ }),

/***/ "./src/components/updateProductDetails.ts":
/*!************************************************!*\
  !*** ./src/components/updateProductDetails.ts ***!
  \************************************************/
/***/ (function(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.updateProductDetails = void 0;
function updateProductDetails(product, productName, productPrice, productImage, buyButton) {
    requestAnimationFrame(() => {
        if (product) {
            productName.textContent = `BOOMSTER Go (${product.productVariant})`;
            productPrice.textContent = `€${(product.productPrice / 100).toFixed(2)}`;
            productImage.src = product.imageUrl;
            buyButton.disabled = !product.inStock;
        }
        else {
            productName.textContent = '';
            productPrice.textContent = '';
            productImage.src = '';
            buyButton.disabled = true;
        }
    });
}
exports.updateProductDetails = updateProductDetails;


/***/ }),

/***/ "./src/main.ts":
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
const products_json_1 = __importDefault(__webpack_require__(/*! ./data/products.json */ "./src/data/products.json"));
const productDisplay_1 = __webpack_require__(/*! ./components/productDisplay */ "./src/components/productDisplay.ts");
document.addEventListener("DOMContentLoaded", () => {
    (0, productDisplay_1.productDisplay)(".product-details", products_json_1.default);
});


/***/ }),

/***/ "./src/data/products.json":
/*!********************************!*\
  !*** ./src/data/products.json ***!
  \********************************/
/***/ (function(module) {

module.exports = /*#__PURE__*/JSON.parse('{"001":{"productVariant":"Night Black","productColour":"#333","productPrice":12550,"inStock":true,"imageUrl":"https://cdn.teufelaudio.com/image/upload/c_fill,f_auto,h_200,q_auto,w_300/v1/products/BOOMSTER_GO/boomster-go-main-black-1300x1300x72.jpg"},"002":{"productVariant":"Sand White","productColour":"#d5ccb8","productPrice":9900,"inStock":false,"imageUrl":"https://cdn.teufelaudio.com/image/upload/c_fill,f_auto,h_200,q_auto,w_300/v1/products/BOOMSTER_GO/boomster-go-main-sand-1300x1300x72.jpg"},"003":{"productVariant":"Space Blue","productColour":"#4b5c7d","productPrice":11550,"inStock":false,"imageUrl":"https://cdn.teufelaudio.com/image/upload/c_fill,f_auto,h_200,q_auto,w_300/v1/products/BOOMSTER_GO/boomster-go-main-blue-1300x1300x72.jpg"},"005":{"productVariant":"Coral Red","productColour":"#ff4040","productPrice":11550,"inStock":true,"imageUrl":"https://cdn.teufelaudio.com/image/upload/c_fill,f_auto,h_200,q_auto,w_300/v1/products/BOOMSTER_GO/boomster-go-main-orange-1300x1300x72.jpg"}}');

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module is referenced by other modules so it can't be inlined
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main.ts");
/******/ 	
/******/ })()
;
//# sourceMappingURL=main.js.map