import { createContext, useRef, useState } from "react";
import axios from "axios";

export const AppContext = createContext();

export const AppContextProvider = (props) => {
  const API_URL = "https://localhost:8080/";
  const inputRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [prevChats, setPrevChats] = useState([]);
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");

  const delayParam = (index, nextWord) => {
    setTimeout(() => {
      setResponse((prev) => prev + nextWord);
    }, 75 * index);
  };

  const openPrevChat = (index) => {
    setShowResult(true);
    const { prompt: prevPrompt, response: prevResponse } = prevChats[index];
    setPrompt(prevPrompt);
    setResponse(prevResponse);
  };

  const newChat = () => {
    setShowResult(false);
  };

  const onSent = async (e, userPrompt) => {
    e.preventDefault();
    if (!userPrompt) return;

    inputRef.current.value = "";
    setIsLoading(true);
    setPrompt(userPrompt);
    setResponse("");

    const rawResponse = await postPrompt(e, userPrompt);

    if (rawResponse) {
      const words = rawResponse.split(" ");
      for (let i = 0; i < words.length; i++) {
        delayParam(i, `${words[i]} `);
      }

      const formattedResponse = rawResponse
        .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
        .replace(/\*/g, "<br/>");

      setPrevChats((prev) => [
        ...prev,
        { prompt: userPrompt, response: formattedResponse },
      ]);
    }
    setIsLoading(false);
  };

  const postPrompt = async (e, userPrompt) => {
    try {
      const apiResponse = await axios.post(API_URL + "api", {
        prompt: userPrompt,
      });
      const data = apiResponse.data;
      return data.response;
    } catch (error) {
      console.error("Error fetching data:", error);
      return "Cannot connect to the server. Please try again later.";
    } finally {
      setShowResult(true);
    }
  };

  const contextValue = {
    inputRef,
    isLoading,
    showResult,
    onSent,
    prevChats,
    setPrevChats,
    response,
    prompt,
    openPrevChat,
    newChat,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {props.children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
