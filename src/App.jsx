import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import {QuizProvider}  from "./context/QuizContext";


const Home = lazy(() => import("./pages/Home"));
const Quiz = lazy(() => import("./pages/Quiz"));
const Result = lazy(() => import("./pages/Result"));
const LeaderBoard = lazy(() => import("./pages/LeaderBoard"));

function App() {
  return (
    <>
      <QuizProvider>
        <BrowserRouter>
          <Suspense fallback={<h3 className="text-center mt-5">Loading...</h3>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/quiz" element={<Quiz />} />
              <Route path="/result" element={<Result />} />
              <Route path="/leaderboard" element={<LeaderBoard />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </QuizProvider>
    </>
  );
}

export default App;
