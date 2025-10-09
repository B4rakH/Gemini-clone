import { createContext, useRef, useState } from "react";
import axios from "axios";

export const AppContext = createContext();

export const AppContextProvider = (props) => {
  const inputRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [prevPrompts, setPrevPrompts] = useState([]);
  const API_URL = "https://localhost:8080/"; // Update with your actual API URL
  const [response, setResponse] = useState();
  //#endregion

  const onSent = async (e, prompt) => {
    await postPrompt(e, prompt);
  };

  const postPrompt = async (e, prompt) => {
    e.preventDefault();

    setIsLoading(true);

    try {
      const response = await axios.post(API_URL + "api", {
        prompt: prompt,
      });
      const data = response.data;
      setResponse(data.response);
      console.log("Response from API:", data);
    } catch (error) {
      console.error("Error fetching data:", error);
      setResponse("There was an error. Please try again.");
    } finally {
      setIsLoading(false);
      setShowResult(true);
    }
  };

  const contextValue = {
    inputRef,
    isLoading,
    showResult,
    setShowResult,
    prevPrompts,
    setPrevPrompts,
    onSent,
    response,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {props.children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
