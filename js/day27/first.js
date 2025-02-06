 //generate a basic insight based on DOB
 
 
 //based on month:size 12 
 const zodiacSigns = [
        "Capricorn","Aquarius","Pisces","Aries","taurus","Gemini",
        "Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius"
    ];

    //based on date
    const compliments = [
        "You have an amazing sense of humor.",
        "Your creativity is inspiring.",
        "You have a kind heart.",
        "You're incredibly talented.",
        "Your positivity is infectious.",
        "You are so thoughtful and considerate.",
        "You light up the room with your presence.",
        "Your confidence is admirable.",
        "You always know how to make people feel special.",
        "You have a great sense of style.",
        "You're a great listener.",
        "Your smile is contagious.",
        "You have a brilliant mind.",
        "You're a natural leader.",
        "You have an incredible work ethic.",
        "You bring out the best in people.",
        "You have a calming presence.",
        "You are genuinely compassionate.",
        "Your laughter brightens everyone's day.",
        "You have a wonderful way with words.",
        "You're an amazing problem solver.",
        "You are full of great ideas.",
        "You're incredibly resourceful.",
        "You are so supportive and encouraging.",
        "You have a fantastic sense of humor.",
        "You're so easy to talk to.",
        "You're incredibly brave and resilient.",
        "You are a ray of sunshine.",
        "Your enthusiasm is contagious.",
        "You're a true friend.",
        "You inspire those around you."
      ];
      

      //size 20
      const victimCardCompliments = [
        "You always go out of your way for others, even when they don’t appreciate it.",
        "You give so much love, yet people often take it for granted.",
        "You work so hard, but others rarely acknowledge your efforts.",
        "You always put others first, even when they don't deserve it.",
        "Your kindness often goes unnoticed, but it doesn't make it any less special.",
        "You sacrifice so much, yet people rarely see it.",
        "You are so understanding, even when others don’t reciprocate.",
        "You have a heart of gold, even though people don’t always value it.",
        "You forgive so easily, even when others don’t deserve your forgiveness.",
        "You constantly help others, but rarely get the same in return.",
        "You’re so patient with everyone, even when they don’t appreciate it.",
        "You stay loyal to people, even when they let you down.",
        "You always give people the benefit of the doubt, even when they take advantage of it.",
        "You put so much effort into relationships, but people don’t always see it.",
        "You always listen to others, even when no one listens to you.",
        "You’re always there for everyone, but they don’t always show up for you.",
        "You care so deeply, even when others don't care back.",
        "You are so generous, but people rarely return the favor.",
        "You always try to make others happy, even if it costs you your own happiness.",
        "You go above and beyond for people, even when they don’t notice."
      ];

      
      //size 30
      const lifeRecommendations = [
        "Feed a street dog or cat.",
        "Plant a tree and nurture it.",
        "Write down three things you're grateful for every day.",
        "Volunteer at a local charity or shelter.",
        "Compliment a stranger genuinely.",
        "Read a new book that inspires you.",
        "Spend 10 minutes meditating daily.",
        "Declutter one area of your home.",
        "Take a walk in nature without your phone.",
        "Start a small garden, even if it's just a few plants.",
        "Donate clothes you no longer wear to those in need.",
        "Call a loved one you haven’t spoken to in a while.",
        "Try learning a new skill or hobby.",
        "Cook a healthy meal for yourself or someone else.",
        "Smile at everyone you meet today.",
        "Write a letter to your future self.",
        "Practice random acts of kindness, like paying for someone’s coffee.",
        "Reduce your screen time and spend it on self-care.",
        "Start journaling your thoughts and emotions.",
        "Do something creative like painting, drawing, or crafting.",
        "Drink more water and stay hydrated throughout the day.",
        "Wake up early and enjoy the sunrise.",
        "Spend time with someone who makes you happy.",
        "Practice deep breathing exercises for relaxation.",
        "Learn to say no to things that don’t align with your goals.",
        "Compliment yourself in the mirror every morning.",
        "Take up a physical activity like yoga or jogging.",
        "Help someone without expecting anything in return.",
        "Spend a day completely offline to reset.",
        "Keep a positivity journal and write down one good thing about your day."
      ];

      
      //size 20
      const futurePredictions = [
        "You will become a crorepati someday.",
        "Your dream job is just around the corner.",
        "You’ll travel to a country you’ve always wanted to visit.",
        "Success will find you in unexpected ways.",
        "You’ll achieve something you never thought possible.",
        "You will inspire many people with your actions.",
        "Your hard work will pay off big time soon.",
        "You’ll build strong and meaningful relationships.",
        "You’re destined to make a positive impact on the world.",
        "A surprise opportunity will change your life.",
        "You’ll create something that will be remembered for years.",
        "Your financial situation will improve significantly.",
        "Happiness and peace are in your near future.",
        "You’ll receive recognition for your efforts soon.",
        "You will unlock your true potential this year.",
        "Good news will arrive when you least expect it.",
        "You’ll meet someone who will change your life for the better.",
        "Your passion will lead you to incredible success.",
        "You’ll discover a hidden talent that will amaze others.",
        "Your future is brighter than you can imagine."
      ];


      const form = document.getElementById("astroForm");

      form.addEventListener("submit",(event)=>{
        event.preventDefault();

        const Name = document.getElementById('name').value;
        const SurName = document.getElementById('surname').value;
        const Day = Number(document.getElementById('day').value);
        const Month =Number(document.getElementById('month').value);
        const Year =Number(document.getElementById('year').value);

        const result = document.getElementById('result');

        const first_massage=`hello ${Name} ${SurName}`;
        const second_massage=`Your Zodiac sign is ${zodiacSigns[Month-1]}`;
        const third_massage= compliments[Day-1];

        const index = Math.floor(Math.random()*20);
        const fourth_massage = victimCardCompliments[index];

        index = (Name.length*SurName.length*Year)%30;
        const fifth_massage = lifeRecommendations[index];

        index = (Day*Month*Year)%20;
        const sixth_massage = futurePredictions[index];

        result.innerHTML = `${first_massage}  ${second_massage} ${third_massage} ${fourth_massage} Our Recomendation for you: ${fifth_massage} Your Future Prediction is: ${sixth_massage}`;


      })
      