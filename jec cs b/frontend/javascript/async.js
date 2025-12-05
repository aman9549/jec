const fatchAPI = async () => {
  try {
    const URL = "https://fakestoreapi.com/products";
    const data = await fetch(URL);
    const respnse = await data.json();

    console.log(respnse);
  } catch (error) {
    console.log(error);
  }
};


fatchAPI();