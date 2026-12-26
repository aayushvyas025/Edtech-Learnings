/**
 * * Project 01 - Fetch API
 */

/**
 * GET Data from Internet with fetchAPI
 *
 */
async function fetchData() {
  try {
    const response = await fetch("./data.json");

    if (!response.ok) {
      throw new Error("Something went wrong while fetching data");
    }

    const data = await response.json();

    return data;
  } catch (error) {
    console.error(`Error while fetching data: ${error.message}`);
    throw error;
  }
}

fetchData()
  .then((data) => console.log(data))
  .catch((err) => console.log(err));

/**
 * POST Data on the Server from client with the help of fetch method
 */

async function createUserPost(title, body, userId) {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      body: JSON.stringify({
        title,
        body,
        userId,
      }),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    });

    if (!response.ok) {
      throw new Error("Error while posting user post");
    }

    const data = response.json();

    return data;
  } catch (error) {
    console.error(`Error while post data: ${error.message}`);
    throw error;
  }
}

createUserPost("I don't know", "This is Random Post", "1234id")
  .then((data) => console.log(data))
  .catch((err) => console.log(err));
