import { useEffect, useRef, useState } from 'react';
import './App.css';
import { StyledPasswordWrapper } from './Button.style';

const texts = [
  'He difficult contented we determine ourselves me am earnestly',
  'Hour no find it park.',
  'Eat welcomed any husbands moderate.',
  'Led was misery played waited almost cousin living.',
  'Of intention contained is by middleton am.',
  'Principles fat stimulated uncommonly considered set especially prosperous.',
  'Sons at park mr meet as fact like.',
];

function Typer() {
  const [text, setText] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [mode, setMode] = useState(false);
  const body = document.querySelector('body');
  const [resultText, setResultText] = useState({
    correct: '',
    unCorrect: '',
    qolgan: '',
  });
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(0);
  const intervalId = useRef(null);

  function timer() {
    if (!intervalId.current) {
      intervalId.current = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 500);
    }
  }

  function switchMode() {
    if (mode) {
      body.style.backgroundColor = 'black';
      setMode(false);
    } else {
      body.style.backgroundColor = 'white';
      setMode(true);
    }
  }

  function genereteText() {
    const randomText = Math.floor(Math.random() * texts.length);
    const result = texts[randomText];
    setText(result);
  }

  function check(inputVal) {
    let correct = '';
    let unCorrect = '';
    let qolgan = '';

    if (inputVal === text) {
      setInputValue('');
      timer();
      alert('Tugadi');
      clearInterval(intervalId.current);
      intervalId.current = null;
      setTime(0);
      setResultText({
        correct: '',
        unCorrect: '',
        qolgan: '',
      });

      const oldScores = JSON.parse(localStorage.getItem('scores')) || [];
      const newScore = { time };

      localStorage.setItem('scores', JSON.stringify([...oldScores, newScore]));

      genereteText();
    } else {
      for (let i = 0; i < text.length; i++) {
        if (inputVal[i]) {
          if (inputVal[i] === text[i] && !unCorrect.length) {
            correct += text[i];
          } else {
            unCorrect += text[i];
            setTime((prev) => prev + 2);
            break;
          }
        } else {
          qolgan = text.slice(i);
          break;
        }
      }
      setResultText({ correct, unCorrect, qolgan });
    }
  }
  const userInput = (e) => {
    const inputVal = e.target.value;
    setInputValue(inputVal);
    timer();
    check(inputVal);
  };

  useEffect(() => {
    if (text) {
      setResultText({ correct: '', unCorrect: '', qolgan: text });
    }
  }, [text]);

  useEffect(() => {
    genereteText();
  }, []);

  useEffect(() => {
    let cc = localStorage.getItem('scores');

    let scoreArr = [];
    if (cc) {
      let local = JSON.parse(localStorage.getItem('scores'));
      local.map((item) => {
        scoreArr.push(item.time);
      });
      let maxNum = Math.min(...scoreArr);

      setScore(maxNum);
    }
  }, [resultText]);

  //

  const [type, setType] = useState(false);
  const show = () => {
    if (type) {
      setType(false);
    } else {
      setType(true);
    }
  };
  const [inputValuee, setValuee] = useState('');
  const inpV = (e) => {
    setValuee(e.target.value);
  };
  return (
    <>
      <h2 id={!mode ? 'sc' : 'll'}>Total Score: {score}</h2>

      <button id={mode ? 'night' : 'light'} onClick={switchMode}>
        {!mode ? 'Light mode' : 'Dark mode'}
      </button>
      <div className="ll">
        <h1 id={!mode ? 't' : 'e'}>
          <span>Timer:</span>
          {time}
        </h1>
        <h2>Spped Type...</h2>
        <div className={!mode ? 'type-box' : 'dark-box'}>
          <p>
            <span style={{ color: 'green' }}>{resultText.correct}</span>
            <span style={{ color: 'red' }}>{resultText.unCorrect}</span>
            <span style={{ color: 'gray' }}>{resultText.qolgan}</span>
          </p>
        </div>
        <input
          value={inputValue}
          onChange={userInput}
          id="inp"
          type="text"
          placeholder="Enter text!"
        />
      </div>
    </>
  );
}

export default Typer;
