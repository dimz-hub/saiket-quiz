'use client'
import React, { useState, useEffect } from 'react'
import { quizData } from '@/utils/mockData';
import Image from 'next/image';
import { useSearchParams,useRouter } from 'next/navigation';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { setScore } from '@/redux/slices/userSlice';
import Loading from '@/component/Loading';

const Quiz = () => {

const dispatch = useDispatch()
 const user = useSelector((state) => state.users)
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentUser = user.user
  const mode = searchParams.get('mode')
  const color = searchParams.get('color')
  const [currentIndex, setCurrentIndex] = useState(0)
const [fiftyQuestion, setFiftyQuestion] = useState(null);
const [hiddenOptions, setHiddenOptions] = useState([]);
const [replaceUsed, setReplaceUsed] = useState(false);


  const [randomMode, setRandomMode] = useState(() =>
  quizData
    .filter(q => q.difficulty === mode)
    .sort(() => Math.random() - 0.5)
    .slice(0, 5)
);

 useEffect(() => {
      if(!currentUser) {
        router.replace('/')
      }
    }, [currentUser,router])

  const [answers, setAnswers] = useState(Array(randomMode.length).fill(""));

  const currentQuestion = randomMode[currentIndex];

const handleFiftyFifty = () => {
  if (fiftyQuestion !== null) return;

  const correct = randomMode[currentIndex].answer; 
  const options = randomMode[currentIndex].options;

  const incorrectIndices = options
    .map((opt, idx) => (opt === correct ? null : idx))
    .filter((idx) => idx !== null);
  const keepWrongIndex =
    incorrectIndices[Math.floor(Math.random() * incorrectIndices.length)];
  const toHide = incorrectIndices.filter((idx) => idx !== keepWrongIndex);

  setHiddenOptions(toHide);
  setFiftyQuestion(currentIndex);   
};

const handleReplaceQuestion = () => {
  if (replaceUsed) return; // already used, do nothing

  const remainingPool = quizData.filter(
    q => q.difficulty === mode && !randomMode.some(rq => rq.id === q.id)
  );

  if (remainingPool.length === 0) {
    alert("No more new questions available.");
    return;
  }

  const newQuestion =
    remainingPool[Math.floor(Math.random() * remainingPool.length)];

  const updatedQuestions = [...randomMode];
  updatedQuestions[currentIndex] = newQuestion;
  setRandomMode(updatedQuestions);

  const updatedAnswers = [...answers];
  updatedAnswers[currentIndex] = "";
  setAnswers(updatedAnswers);
  setReplaceUsed(true);
};


  const handleOptionChange = (value) => {
    const updated = [...answers];
    updated[currentIndex] = value;
    setAnswers(updated);
  };


const handleNext = () => {
  setCurrentIndex(prev => {
    const next = prev + 1;
    if (next < randomMode.length) {
      if (fiftyQuestion !== next) setHiddenOptions([]);
      return next;
    }
    return prev;
  });
};
 
const handlePrev = () => {
  setCurrentIndex(prev => {
    const prevIndex = prev - 1;
    if (prevIndex >= 0) {
      if (fiftyQuestion !== prevIndex) setHiddenOptions([]);
      return prevIndex;
    }
    return prev;
  });
};

   const handleSubmit = () => {
    let count = 0;
    randomMode.forEach((q, idx) => {
      if (answers[idx] === q.answer) count++;
    });
    dispatch(setScore(count))
    router.push('/result')
  };


 
  let headColor = ''

  if(mode === 'easy') {
    headColor = 'easyHead'
  } else if (mode === 'medium') {
  headColor = 'mediumHead'
  } else {
   headColor = 'hardHead'
  }

  return (
    <>
    { currentUser ?
    <div>
        <div className='h-[100vh]'>
            <h1 className={`${headColor} pt-[35px] text-[28px]  text-center`}> Join The Trivia Fun! </h1>
            <div className='w-[95vw] mt-[60px] h-[60vh] md:h-[65vh] mx-[auto] bg-[white] text-black rounded-lg'>

            <div className={` text-[20px] overflow-hidden flex items-center justify-center gap-[5px]  text-center p-3 ${mode} text-white rounded-t-lg`}><p className='uppercase'>{mode} </p> Mode</div>
            <div className='w-[90vw] mx-auto pt-[10px] flex flex-col'>

            <p>Welcome {user.user},</p>
            <div className='flex flex-col justify-between h-[50vh]'>

            <div className='flex flex-col items-center mt-[35px]'>
             <div className='mb-[30px] '>
            {currentQuestion.question}  
            </div>   
          <ol type="A">
  {currentQuestion.options.map((opt, i) => (
    hiddenOptions.includes(i) ? null : (     
      <li key={i}>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name={`q-${currentIndex}`}
            value={opt}
            className="accent-blue-600"
            checked={answers[currentIndex] === opt}
            onChange={() => handleOptionChange(opt)}
          />
          {opt}
        </label>
      </li>
    )
  ))}
</ol>

        <div className='flex items-center mt-[30px] gap-[20px] '>
        
            
          <button className='hover:cursor-pointer' disabled={currentIndex === 0}  onClick={() => handlePrev()}>Previous</button>
          <div>
          {
            currentIndex === randomMode.length - 1 ?
            <button className='hover:cursor-pointer' onClick={handleSubmit} disabled = {!answers[currentIndex]}  >Submit</button> : 
            <button  className='hover:cursor-pointer'    disabled={currentIndex === randomMode.length - 1  || !answers[currentIndex]}  onClick={ () =>handleNext()}>Next</button>
   
          }
          </div>
        </div>
          </div>
                </div> 
                <div className='flex  text-white mt-[-80px] gap-[10px] justify-between'>
                    <span className={`rounded-sm w-[60px] ${mode}  flex justify-center items-center h-[50px]`}><Link href={'/'}>Home</Link></span>
                    <span disabled = {fiftyQuestion !== null} onClick={handleFiftyFifty} className={`rounded-sm w-[60px] ${mode} hover:cursor-pointer  flex justify-center items-center h-[50px]`}>50/50</span>
                    <span onClick={handleReplaceQuestion} disabled={replaceUsed} className={`rounded-sm w-[60px] ${mode} hover:cursor-pointer  flex justify-center items-center h-[50px]`}><p>New</p> <Image  src='/question-mark.png' alt ='question-mark' width={15} height={15}/> </span>
                    <span className={`rounded-sm w-[60px] ${mode}  flex justify-center items-center h-[50px]`}><Link href={'/mode'}>Mode</Link></span>
                </div>
            </div>
             </div>
            </div>

    </div>
    : <Loading />}
            </>
  )
}

export default Quiz