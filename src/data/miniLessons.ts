import type { MiniLesson, Topic } from '../types'

// ===================================================================
// MINI_LESSONS
// -------------------------------------------------------------------
// Short "re-teach" lessons shown to a player when adaptive logic
// detects they're struggling with a topic. Each lesson follows the
// same friendly structure:
//   1. concept   -> Simple Explanation
//   2. visual    -> Visual Example (DSL spec, see VisualRenderer.tsx)
//   3. example   -> Real-Life Analogy
//   4. practice  -> Easy Practice Question
//   5. challenge -> Stretch / Challenge Question
// ===================================================================

export const MINI_LESSONS: MiniLesson[] = [
  {
    topic: 'Number Patterns',
    title: 'Cracking the Pattern Code',
    concept:
      "Let's review this together! A number pattern is just a list of numbers that follow a hidden rule. To find the rule, look at how the numbers change from one to the next. Sometimes you add the same amount each time, sometimes you subtract, and sometimes you double. Once you spot the rule, you can use it to figure out what comes next!",
    visual: 'pattern:5,10,15,20,?',
    example:
      "Think of it like leveling up in a video game where every level needs 5 more points than the last. If level 1 needs 5 points, level 2 needs 10, and level 3 needs 15, you can predict exactly how many points level 4 will need without anyone telling you!",
    practice: {
      question: 'What number comes next in this pattern: 5, 10, 15, 20, ?',
      visual: 'pattern:5,10,15,20,?',
      options: [
        { label: 'A', text: '22' },
        { label: 'B', text: '24' },
        { label: 'C', text: '25' },
        { label: 'D', text: '30' },
      ],
      answer: 'C',
      explanation:
        'Look at how each number changes: 5 to 10 is +5, 10 to 15 is +5, and 15 to 20 is +5. The rule is "add 5 each time," so the next number is 20 + 5 = 25.',
    },
    challenge: {
      question: 'A pattern starts 3, 6, 12, 24, ?. What number comes next?',
      visual: 'pattern:3,6,12,24,?',
      options: [
        { label: 'A', text: '30' },
        { label: 'B', text: '36' },
        { label: 'C', text: '40' },
        { label: 'D', text: '48' },
      ],
      answer: 'D',
      explanation:
        'This time the numbers are not just adding the same amount each time. Check the relationship instead: 3 to 6 is x2, 6 to 12 is x2, and 12 to 24 is x2. The rule is "double the number," so the next number is 24 x 2 = 48.',
    },
  },
  {
    topic: 'Word Problems',
    title: 'Turning Stories into Math',
    concept:
      "Let's review this together! A word problem is just a story hiding a math question. Your job is to find three things: what numbers you already know, what the question is actually asking for, and which operation (add, subtract, multiply, or divide) connects them. Sometimes a problem describes two groups that overlap, like people who like more than one thing. Drawing a quick picture or writing down the numbers can make the story much clearer.",
    visual: 'bars:Soccer=12,Basketball=9,Both=5',
    example:
      "Imagine your friend says, 'I had 8 trading cards, traded away 3, and then got 5 new ones from my cousin.' To find out how many cards they have now, you turn that story into math: 8 minus 3, plus 5. Word problems are really just stories about your everyday life, written in number form!",
    practice: {
      question:
        'Maya has 8 stickers. She gives 3 stickers to her friend, and then her aunt gives her 5 more stickers. How many stickers does Maya have now?',
      options: [
        { label: 'A', text: '6' },
        { label: 'B', text: '8' },
        { label: 'C', text: '10' },
        { label: 'D', text: '16' },
      ],
      answer: 'C',
      explanation:
        'Start with what Maya has: 8 stickers. She gives away 3, so 8 - 3 = 5. Then she gets 5 more, so 5 + 5 = 10. Maya now has 10 stickers.',
    },
    challenge: {
      question:
        'In a class of 20 students, 12 like soccer and 9 like basketball. 5 students like both sports. How many students like neither sport?',
      visual: 'bars:Soccer=12,Basketball=9,Both=5',
      options: [
        { label: 'A', text: '3' },
        { label: 'B', text: '4' },
        { label: 'C', text: '5' },
        { label: 'D', text: '8' },
      ],
      answer: 'B',
      explanation:
        'First find how many students like at least one sport. Add the two groups (12 + 9 = 21), but the 5 who like both got counted twice, so subtract them once: 21 - 5 = 16 students like at least one sport. Out of 20 students total, 20 - 16 = 4 students like neither.',
    },
  },
  {
    topic: 'Factors & Multiples',
    title: 'Factor and Multiple Friends',
    concept:
      "Let's review this together! A factor of a number is a number that divides into it evenly, with nothing left over. A multiple of a number is what you get when you multiply it by 1, 2, 3, and so on - basically its times-table list. So 3 is a factor of 12 (because 12 / 3 = 4 exactly), and 12 is a multiple of 3 (because 3 x 4 = 12). Every number has its own special list of factors and an endless list of multiples!",
    visual: 'pattern:3,6,9,12,?',
    example:
      "Think about packing chocolate bars into boxes. If you have 12 chocolates and want to put an equal number in each box with none left over, you could use 1, 2, 3, 4, 6, or 12 boxes - those are all factors of 12. And if each box always holds 3 chocolates, the total chocolates (3, 6, 9, 12...) are all multiples of 3.",
    practice: {
      question: 'Which of these numbers is a factor of 18?',
      options: [
        { label: 'A', text: '4' },
        { label: 'B', text: '5' },
        { label: 'C', text: '6' },
        { label: 'D', text: '7' },
      ],
      answer: 'C',
      explanation:
        'A factor must divide the number evenly with no remainder. 18 / 6 = 3 exactly, so 6 is a factor of 18. Check the others: 18 / 4, 18 / 5, and 18 / 7 all leave a remainder.',
    },
    challenge: {
      question: 'What is the smallest number that is a multiple of both 4 and 6?',
      options: [
        { label: 'A', text: '10' },
        { label: 'B', text: '12' },
        { label: 'C', text: '18' },
        { label: 'D', text: '24' },
      ],
      answer: 'B',
      explanation:
        'List multiples of 4: 4, 8, 12, 16, 20, 24... Now list multiples of 6: 6, 12, 18, 24... The smallest number that appears in both lists is 12, so 12 is the smallest common multiple of 4 and 6.',
    },
  },
  {
    topic: 'Fractions',
    title: 'Pieces of the Whole',
    concept:
      "Let's review this together! A fraction shows a part of a whole. The bottom number (denominator) tells you how many equal pieces the whole is cut into, and the top number (numerator) tells you how many of those pieces you actually have. When you multiply two fractions, you are finding 'a fraction OF a fraction' - a smaller piece of an already small piece.",
    visual: 'fractionGrid:1/3|1/2',
    example:
      "Picture a pizza cut into 4 equal slices. If you eat 3 of those slices, you ate 3/4 of the pizza. Now imagine your friend only wants half of one of those slices - that's a fraction of a fraction, just like multiplying fractions together!",
    practice: {
      question: 'What is 1/2 of 8 candies?',
      visual: 'fraction:1/2',
      options: [
        { label: 'A', text: '2' },
        { label: 'B', text: '4' },
        { label: 'C', text: '6' },
        { label: 'D', text: '8' },
      ],
      answer: 'B',
      explanation:
        'Finding "1/2 of" a number means dividing it into 2 equal groups and taking 1 group. 8 candies split into 2 equal groups gives 4 candies in each group, so 1/2 of 8 is 4.',
    },
    challenge: {
      question: 'What is 1/3 of 1/2?',
      visual: 'fractionGrid:1/3|1/2',
      options: [
        { label: 'A', text: '1/6' },
        { label: 'B', text: '1/5' },
        { label: 'C', text: '2/3' },
        { label: 'D', text: '1/2' },
      ],
      answer: 'A',
      explanation:
        'To multiply fractions, multiply the numerators together and the denominators together: (1 x 1) / (3 x 2) = 1/6. So 1/3 of 1/2 is 1/6 - a small piece of an already small piece.',
    },
  },
  {
    topic: 'Place Value',
    title: 'Every Digit Has a Job',
    concept:
      "Let's review this together! In any number, each digit has a job based on where it sits - that's called its place value. The digit on the far right is the ones place, next is the tens place, then hundreds, then thousands, and so on. Moving one spot to the left makes a digit worth 10 times more, and moving one spot to the right makes it worth 10 times less.",
    visual: 'bars:Hundreds=800,Tens=20,Ones=7',
    example:
      "Think about your allowance in dollar bills. A $1 bill is like the ones place, a $10 bill is like the tens place, and a $100 bill is like the hundreds place. If you have 8 hundred-dollar bills, 2 ten-dollar bills, and 7 one-dollar bills, you have $827 - and each bill's value depends entirely on which 'place' it represents!",
    practice: {
      question: 'In the number 4,827, what is the value of the digit 8?',
      visual: 'bars:Hundreds=800,Tens=20,Ones=7',
      options: [
        { label: 'A', text: '8' },
        { label: 'B', text: '80' },
        { label: 'C', text: '800' },
        { label: 'D', text: '8,000' },
      ],
      answer: 'C',
      explanation:
        'In 4,827, the digit 8 is in the hundreds place (the third digit from the right). That means it represents 8 hundreds, which is 800.',
    },
    challenge: {
      question: 'What number is 100 more than 2,357?',
      options: [
        { label: 'A', text: '2,367' },
        { label: 'B', text: '2,457' },
        { label: 'C', text: '3,357' },
        { label: 'D', text: '2,358' },
      ],
      answer: 'B',
      explanation:
        'Adding 100 only changes the hundreds digit (and any digits that need to "carry"). 2,357 has 3 in the hundreds place; adding one more hundred makes it 4. So 2,357 + 100 = 2,457.',
    },
  },
  {
    topic: 'Geometry',
    title: 'Shapes, Sides, and Spaces',
    concept:
      "Let's review this together! Shapes can be described by counting their sides (the straight edges) and their vertices (the pointy corners where sides meet). Perimeter is the total distance all the way around the outside of a shape - like walking along its edges. Area is the amount of flat space covered inside the shape. Different shapes have different numbers of sides and corners, and that's how we tell them apart.",
    visual: 'shapes:Triangle,Square,Pentagon,Hexagon',
    example:
      "Picture a rectangular board game box. The perimeter is like the length of ribbon you'd need to wrap all the way around the edge of the box, and the area is like how much wrapping paper you'd need to cover the entire flat top of the box. Counting the box's corners (4) tells you it's a rectangle!",
    practice: {
      question: 'How many sides does a pentagon have?',
      visual: 'shapes:Pentagon',
      options: [
        { label: 'A', text: '4' },
        { label: 'B', text: '5' },
        { label: 'C', text: '6' },
        { label: 'D', text: '8' },
      ],
      answer: 'B',
      explanation:
        '"Penta" means five, so a pentagon is a shape with exactly 5 straight sides and 5 corners (vertices).',
    },
    challenge: {
      question: 'A rectangle is 6 cm long and 4 cm wide. What is its perimeter?',
      options: [
        { label: 'A', text: '10 cm' },
        { label: 'B', text: '20 cm' },
        { label: 'C', text: '24 cm' },
        { label: 'D', text: '40 cm' },
      ],
      answer: 'B',
      explanation:
        'Perimeter is the distance all the way around. A rectangle has two lengths and two widths, so add them all: 6 + 4 + 6 + 4 = 20 cm. A quicker way is 2 x (length + width) = 2 x (6 + 4) = 2 x 10 = 20 cm.',
    },
  },
  {
    topic: 'Logic',
    title: 'Becoming a Math Detective',
    concept:
      "Let's review this together! Logic puzzles are like being a detective - you gather clues and use careful reasoning to find the one answer that fits all of them. Sometimes you spot a pattern or rule, sometimes you work backwards from what you're told, and sometimes you test each possible answer to see which one works and rule out the rest. The key is to use ALL the clues together, not just one.",
    visual: 'pattern:1,2,4,8,?',
    example:
      "It's just like playing a guessing game with a friend where they give you hints one at a time - 'it's bigger than 10,' 'it's an even number,' 'its digits add up to 9.' Each clue narrows down the possibilities until only one number can be the answer. That's exactly how logic puzzles work!",
    practice: {
      question: 'Look at this pattern: 1, 2, 4, 8, ?. What number comes next?',
      visual: 'pattern:1,2,4,8,?',
      options: [
        { label: 'A', text: '10' },
        { label: 'B', text: '12' },
        { label: 'C', text: '16' },
        { label: 'D', text: '20' },
      ],
      answer: 'C',
      explanation:
        'Check the relationship between each pair of numbers: 1 to 2 is x2, 2 to 4 is x2, and 4 to 8 is x2. The rule is "double the number each time," so the next number is 8 x 2 = 16.',
    },
    challenge: {
      question:
        'I am thinking of a number. It is even. It is greater than 10 and less than 20. The sum of its digits is 9. What number am I thinking of?',
      options: [
        { label: 'A', text: '12' },
        { label: 'B', text: '14' },
        { label: 'C', text: '16' },
        { label: 'D', text: '18' },
      ],
      answer: 'D',
      explanation:
        'First narrow it down using the clues: it must be even and between 10 and 20, so the possibilities are 12, 14, 16, and 18. Now check which one has digits that add up to 9: 1+2=3, 1+4=5, 1+6=7, 1+8=9. Only 18 fits all the clues!',
    },
  },
  {
    topic: 'Ratios',
    title: 'Comparing Amounts with Ratios',
    concept:
      "Let's review this together! A ratio compares two amounts, like saying 'for every 2 red marbles, there are 3 blue marbles.' We can write this as 2:3. The cool part is that ratios can be scaled up or down to make 'equivalent ratios' - as long as you multiply or divide BOTH numbers by the same amount, the comparison stays exactly the same.",
    visual: 'ratio:2:3|Red|Blue',
    example:
      "Imagine a recipe for trail mix that says 'for every 2 scoops of nuts, add 3 scoops of raisins.' If you want to make a bigger batch, you might use 4 scoops of nuts and 6 scoops of raisins - that's still the same ratio (2:3 doubled to 4:6), so the trail mix tastes exactly the same, just in a bigger bowl!",
    practice: {
      question:
        'A bag has red marbles and blue marbles in the ratio 2:3. If there are 10 marbles in total, how many are red?',
      visual: 'ratio:2:3|Red|Blue',
      options: [
        { label: 'A', text: '2' },
        { label: 'B', text: '3' },
        { label: 'C', text: '4' },
        { label: 'D', text: '6' },
      ],
      answer: 'C',
      explanation:
        'The ratio 2:3 means the marbles are split into 2 + 3 = 5 equal "parts." Since there are 10 marbles total, each part is worth 10 / 5 = 2 marbles. Red marbles get 2 parts, so red = 2 x 2 = 4.',
    },
    challenge: {
      question:
        'A recipe uses flour and sugar in the ratio 3:2. If you use 12 cups of flour, how many cups of sugar do you need?',
      visual: 'ratio:3:2|Flour|Sugar',
      options: [
        { label: 'A', text: '6' },
        { label: 'B', text: '8' },
        { label: 'C', text: '9' },
        { label: 'D', text: '18' },
      ],
      answer: 'B',
      explanation:
        'The ratio 3:2 means flour is to sugar as 3 is to 2. Since 12 cups of flour is 4 times bigger than 3 (because 3 x 4 = 12), multiply the sugar amount by the same factor: 2 x 4 = 8. So you need 8 cups of sugar.',
    },
  },
  {
    topic: 'Measurement & Time',
    title: 'Mastering Units and Time',
    concept:
      "Let's review this together! Measurement is all about converting between units, like minutes and hours, or millimeters and meters. To convert, you multiply or divide by the conversion factor - for example, since there are 60 minutes in 1 hour, you multiply hours by 60 to get minutes. For time problems, think step by step about how the clock moves forward, and remember that after 12 it wraps back around (and after Sunday, the days of the week start over too)!",
    visual: 'clock:3:00',
    example:
      "Think about practice time for your favorite sport. If practice starts at 4:00 PM and lasts for 1 hour and 30 minutes, you can figure out it ends at 5:30 PM by adding the time step by step. And if you know a movie is 2 hours long, you also know that's the same as 120 minutes - just like knowing $1 is the same as 100 cents!",
    practice: {
      question: 'How many minutes are there in 2 hours?',
      visual: 'clock:2:00',
      options: [
        { label: 'A', text: '60' },
        { label: 'B', text: '90' },
        { label: 'C', text: '100' },
        { label: 'D', text: '120' },
      ],
      answer: 'D',
      explanation:
        'There are 60 minutes in 1 hour. To convert hours to minutes, multiply by 60. So 2 hours = 2 x 60 = 120 minutes.',
    },
    challenge: {
      question: 'A movie starts at 3:45 PM and lasts 1 hour and 30 minutes. What time does it end?',
      visual: 'clock:3:45',
      options: [
        { label: 'A', text: '4:45 PM' },
        { label: 'B', text: '5:00 PM' },
        { label: 'C', text: '5:15 PM' },
        { label: 'D', text: '5:30 PM' },
      ],
      answer: 'C',
      explanation:
        'Add the hour first: 3:45 PM + 1 hour = 4:45 PM. Then add the 30 minutes: 4:45 + 15 minutes gets you to 5:00 PM, and there are 15 minutes left to add, which gets you to 5:15 PM.',
    },
  },
  {
    topic: 'Algebra',
    title: 'Solving for the Mystery Number',
    concept:
      "Let's review this together! In algebra, we use a symbol like ? or x to stand for a number we don't know yet - a mystery number. To find it, we work backwards using 'opposite' (inverse) operations: the opposite of adding is subtracting, and the opposite of multiplying is dividing. By undoing each step in reverse order, the mystery number reveals itself!",
    visual: 'bars:Left side=12,Known part=5',
    example:
      "It's like a balance scale at the playground see-saw - both sides have to stay equal. If you know one side weighs 12 and part of the other side weighs 5, you can figure out the missing weight needed to balance it out. Algebra is just a neat way of writing down that balancing puzzle with numbers and a mystery symbol.",
    practice: {
      question: 'Solve for the mystery number: ? + 5 = 12',
      visual: 'bars:Left side=12,Known part=5',
      options: [
        { label: 'A', text: '5' },
        { label: 'B', text: '6' },
        { label: 'C', text: '7' },
        { label: 'D', text: '17' },
      ],
      answer: 'C',
      explanation:
        'To undo "+ 5", do the opposite operation: subtract 5 from both sides. 12 - 5 = 7, so the mystery number is 7. Check it: 7 + 5 = 12. Correct!',
    },
    challenge: {
      question: 'Solve for the mystery number: 3 x ? - 4 = 11',
      options: [
        { label: 'A', text: '3' },
        { label: 'B', text: '4' },
        { label: 'C', text: '5' },
        { label: 'D', text: '7' },
      ],
      answer: 'C',
      explanation:
        'Undo the steps in reverse order. First undo "- 4" by adding 4 to both sides: 11 + 4 = 15, so 3 x ? = 15. Then undo "x 3" by dividing both sides by 3: 15 / 3 = 5. The mystery number is 5. Check it: 3 x 5 - 4 = 15 - 4 = 11. Correct!',
    },
  },
]

export function getMiniLesson(topic: Topic): MiniLesson | undefined {
  return MINI_LESSONS.find((l) => l.topic === topic)
}
