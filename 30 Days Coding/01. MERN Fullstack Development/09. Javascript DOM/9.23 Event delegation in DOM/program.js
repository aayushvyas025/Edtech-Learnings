document.addEventListener("DOMContentLoaded", () => {
  /**
   * ? Event delegation
   *  Event delegation is design pattern where you attach a single event listener to a common parent element instead of adding individual listeners to multiple child elements.
   *
   * ? How it Works ?
   *  Event delegation relies on event bubbling. When an event (like a click) happens on a child element, it trigger on that elements first than `bubbles` upward through its parent and ancestor elements in the DOM tree.
   *
   * 1. Attach to parent: You place a listener on a container elements (like a <ul> or <div>).
   *
   * 2. Identify the origin: Inside the callbacks function you use event.target to inspect the exact child element that was clicked (as opposed to event.currentTarget which refers to the parent holding the listener).
   *
   * 3. Filter and execute: You check if event.target matches the specific element you care about before running your logic.
   *
   * ? Practical Example:
   *  Instead of looping through every <li> in a list to attach a click listener, attach one listener to the parent <ul>:
   *
   */
  const taskList = document.getElementById("task-list");
  taskList.addEventListener("click", (event) => {
    // check if the clicked element (or an ancestor inside the list) is the delete
    const deleteBtn = event.target.closest(".delete-btn");
    if (deleteBtn) {
      const listItem = deleteBtn.closest("li");
      listItem.remove();
    }
  });

  /**
   * ! Tip: Using event.target.closest(.selector) is safer than checking event.target.tagName because it still works if the button contains nested elements like an <span> or <svg> icon.  
   * 
   * ? Key Benefits : 
   *   - Lower memory usage: One event listener consumes significantly less memory than hundreds of individual listeners on large lists or tables. 
   *   - Automatic support for dynamic elements: if you add new <li> items to the DOM later via javascript, they automatically work without needing to attach new listeners. 
   *  - Cleaner code: You centralize your event-handling logic in one place rather than managing listener setup and teardown across multiple elements. 
   */
});
