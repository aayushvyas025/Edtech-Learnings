document.addEventListener("DOMContentLoaded", () => {
  /**
   * ? Dimension of DOM elements
   *  - Javascript provides three primary sets of read-only properties - along with `getBoundingClientRect()` to measure the dimension of HTML DOM elements depending on whether you need to visible area, the full scrollable content or the exact rendered size.
   *
   * ?  Element Dimension Properties:
   *   Client Width/Client Height:
   *    - What it measures: Visible content are inside the element.
   *    - Includes Padding: Yes
   *    - Includes Border: No
   *    - Includes Scrollbar: No
   *    - Return Type: Integer (px)
   *
   *  offsetWidth/offsetHeight
   *   - What it measures: Total layout space occupied by the element.
   *   - Includes Padding: Yes
   *   - Includes Border: Yes
   *   - Includes Scrollbar: Yes
   *   - Return Type: Integer (px)
   *
   *  scrollWidth/scrollHeight
   *   - What it measures: Entire content size, including hidden overflow
   *   - Includes: Padding: Yes
   *   - Includes Border: No
   *   - Includes Scrollbar: No
   *   - Return Type: Integer (px)
   *
   *  getBoundClientReact()
   *   - What if  measures: Exact rendered size and viewport position (accounts for CSS transform)
   *   - Includes: Padding: Yes
   *   - Includes Border: Yes
   *   - Includes Scrollbar: Yes
   *   - Return Type: Integer (px)
   */
  const div = document.getElementById("box");

  /**
   * client width and clientHeight property
   */
  console.log(div.clientWidth); // Output: 600
  console.log(div.clientHeight); // Output: 400

  /**
   * offsetWidth/offsetHeight property
   */
  console.log(div.offsetHeight); // Output: 400
  console.log(div.offsetWidth); // Output: 600

  /**
   * scrollHeight/ scrollWidth property
   */
  console.log(div.scrollHeight); // Output: 600
  console.log(div.scrollWidth); // Output:  400

  /**
   * getBoundClientReact() property
   */
  const boxDimension = div.getBoundingClientRect();
  console.log("top:", boxDimension.top, " bottom:", boxDimension.bottom);
  /**
   * top: 93.5999984741211  bottom: 493.5999984741211
   */
  console.log("left:", boxDimension.left, " right:", boxDimension.right);
  /**
   * program.js:63 left: 16  right: 616
   */
});
