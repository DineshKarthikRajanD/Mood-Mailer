import MoodInput from "@/components/MoodInput";
import MoodOutput from "@/components/MoodOutput";
import { useState } from "react";

const Home = () => {
  const [mood, setMood] = useState("");
  const [subject, setSubject] = useState("");
  const [footer, setFooter] = useState("");
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    const lowerMood = mood.toLowerCase();

    if (lowerMood.includes("happy")) {
      setSubject("Feeling Great Today!..");
      setFooter("Stay awesome");
    } else if (lowerMood.includes("sad")) {
      setSubject("Just another tough day");
      setFooter("Don't feel sad");
    } else if (lowerMood.includes("angry")) {
      setSubject("Need to cool of !...");
      setFooter("Take a Deep breaths");
    } else {
      setSubject("Mood update");
      setFooter("Catch you later");
    }
    setGenerated(true);
  };

  const handleReset = () => {
    setMood("");
    setSubject("");
    setFooter("");
    setGenerated(false);
  };

  return (
    <div className="max-w-xl mx-auto mt-20 p-6 border rounded-lg shadow-sm bg-white space-y-4">
      <h1 className="text-2xl font-bold text-gray-800">MoodMail Generator</h1>
      <MoodInput
        mood={mood}
        setMood={setMood}
        onGenerate={handleGenerate}
        disabled={generated}
      />

      <MoodOutput subject={subject} footer={footer} onReset={handleReset} />
    </div>
  );
};

export default Home;
