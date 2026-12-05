function repeatLetters(word, number) {

    if(number < 1)
    {
        return "";
    }

    let answer = "";
    for (let i = 0; i < word.length * number; i++)
    {
        answer += word[Math.floor(i / number)];
    }

    return answer;
  }
