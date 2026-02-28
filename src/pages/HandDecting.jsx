import React, { useEffect, useRef, useState } from "react";
import Confetti from "react-confetti";
import losesound from "../sound/faha.mp3"
import hindustani from "../sound/hindustani.mp3"
import {
  HandLandmarker,
  FilesetResolver,
} from "@mediapipe/tasks-vision";

export default function Home2() {
  const [showConfetti, setShowConfetti] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const handLandmarkerRef = useRef(null);
  const animationRef = useRef(null);
  const landmarksRef = useRef(null); // store latest landmarks (NO re-render)
  const machineMove = ["rock", "paper", "scissor"];

  const [machine, setMachine] = useState("No gesture");
  const [gesture, setGesture] = useState("No gesture");
  const [winner, setWinner] = useState(null);

  useEffect(() => {
    let running = true;

    const init = async () => {
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
      );

      handLandmarkerRef.current =
        await HandLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
          },
          runningMode: "VIDEO",
          numHands: 1,
        });

      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      videoRef.current.srcObject = stream;
      await videoRef.current.play();

      detect();
    };

    const detect = () => {
      if (!running) return;

      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      if (video.readyState !== 4) {
        animationRef.current = requestAnimationFrame(detect);
        return;
      }

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const results =
        handLandmarkerRef.current.detectForVideo(
          video,
          performance.now()
        );

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.save();
      ctx.scale(-1, 1);
      ctx.drawImage(
        video,
        -canvas.width,
        0,
        canvas.width,
        canvas.height
      );
      ctx.restore();

      if (results.landmarks?.length > 0) {
        const landmarks = results.landmarks[0];
        landmarksRef.current = landmarks; // store without re-render

        landmarks.forEach((p) => {
          ctx.beginPath();
          ctx.arc(
            canvas.width - p.x * canvas.width,
            p.y * canvas.height,
            5,
            0,
            Math.PI * 2
          );
          ctx.fillStyle = "red";
          ctx.fill();
        });
      }

      animationRef.current = requestAnimationFrame(detect);
    };

    init();

    return () => {
      running = false;
      cancelAnimationFrame(animationRef.current);
      const stream = videoRef.current?.srcObject;
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, []);


  //restart
  const restartGame = () => {
    setGesture("No gesture");
    setMachine("No gesture");
    setWinner(null);
    setShowConfetti(false);
  };

  // 🎮 Rock Paper Scissors Logic
  const checkGesture = () => {
    const landmarks = landmarksRef.current;

    if (!landmarks) {
      setGesture("No hand detected");
      return;
    }

    const indexUp = landmarks[8].y < landmarks[6].y;
    const middleUp = landmarks[12].y < landmarks[10].y;
    const ringUp = landmarks[16].y < landmarks[14].y;
    const pinkyUp = landmarks[20].y < landmarks[18].y;

    let userResult = "Unknown";

    if (!indexUp && !middleUp && !ringUp && !pinkyUp)
      userResult = "rock";

    else if (indexUp && middleUp && ringUp && pinkyUp)
      userResult = "paper";

    else if (indexUp && middleUp && !ringUp && !pinkyUp)
      userResult = "scissor";

    const idx = Math.floor(Math.random() * 3);
    const machineResult = machineMove[idx];

    setMachine(machineResult);
    setGesture(userResult);

    // WINNER LOGIC
    if (userResult === machineResult) {
      setWinner("Draw 🤝");
      setTimeout(() => {
        restartGame();
      }, 1500);
    }
    else if (
      (userResult === "rock" && machineResult === "scissor") ||
      (userResult === "paper" && machineResult === "rock") ||
      (userResult === "scissor" && machineResult === "paper")
    ) {
      setShowConfetti(true);
      setWinner("You Win 🏆");
    }
    else {
      const audio = new Audio(losesound);
      audio.play();
      setWinner("Pappu Wins 🤡");
    }
  };

  return (
    <div className="h-screen bg-gray-950 text-white flex flex-col justify-center items-center">

      {/* TITLE */}
      <h1 className="text-2xl font-bold mb-8">
        Rock Paper Scissors 🎮
      </h1>

      {/* MAIN ROW */}
      <div className="flex items-center justify-center gap-16">

        {/* PLAYER SIDE */}
        <div className="flex flex-col items-center">

          <div className="w-72 h-60 bg-gray-800 rounded-xl flex items-center justify-center overflow-hidden">
            {showConfetti && <Confetti />}
            <video ref={videoRef} style={{ display: "none" }} />
            <canvas
              ref={canvasRef}
              className="w-full h-full object-cover"
            />
          </div>

          <p className="mt-4 text-lg font-semibold text-gray-300">
            YOU 😎
          </p>

          <p className="mt-1 text-xl">
            {gesture}
          </p>

        </div>

        {/* PAPPU SIDE */}
        <div className="flex flex-col items-center">

          <div className="w-72 h-60 bg-gray-800 rounded-xl flex items-center justify-center overflow-hidden">
            <img
              src="https://pics.craiyon.com/2023-11-17/zUaIMVJDQZ-Hf307fzg9kA.webp"
              alt="Pappu"
              className="w-full h-full object-cover"
            />
          </div>

          <p className="mt-4 text-lg font-semibold text-gray-300">
            PAPPU 🤡
          </p>

          <p className="mt-1 text-xl">
            {machine}
          </p>

        </div>

      </div>

      {/* WINNER TEXT */}
      {winner && (
        <h2 className="mt-8 text-2xl font-bold text-yellow-400">
          {winner}
        </h2>
      )}

      {/* BUTTON CENTER */}
      <div className="mt-8">
        {!winner && (
          <button
            onClick={checkGesture}
            className="px-10 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-lg font-semibold transition"
          >
            Start
          </button>
        )}

        {winner && (
          <button
            onClick={restartGame}
            className="px-10 py-3 bg-red-600 hover:bg-red-700 rounded-lg text-lg font-semibold transition"
          >
            Restart
          </button>
        )}
      </div>

    </div>
  );
}
