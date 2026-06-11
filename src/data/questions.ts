import type { Question } from '../types'

export const QUESTIONS: Question[] = [
  {
    id: 1,
    topic: 'Number Patterns',
    difficulty: 'Easy',
    objective: 'Find the rule in a growing number pattern and use it to predict the next term.',
    question: 'What is the missing number?\n10, 11, 13, 16, ___',
    visual: 'pattern:10,11,13,16,?',
    options: [
      { label: 'A', text: '18' },
      { label: 'B', text: '19' },
      { label: 'C', text: '20' },
      { label: 'D', text: '21' },
    ],
    answer: 'C',
    explanation:
      "Let's look at the gaps between each number. From 10 to 11, we add 1. From 11 to 13, we add 2. From 13 to 16, we add 3. Do you see the pattern? Each gap is one bigger than the last gap! So the next gap should be +4. That means 16 + 4 = 20.",
    analogy:
      "Think of climbing stairs where each step is a little taller than the last. The first step up is tiny (+1), the next is a bit bigger (+2), then bigger again (+3). The next step up has to keep growing the same way, so it's +4.",
    trick:
      "💡 Math Trick: When a pattern isn't adding the same number each time, write the gaps between numbers underneath the sequence. The gaps often form their own simple pattern!",
    hints: [
      'Hint 1: Look at how much the numbers increase each time — is it the same amount, or is it changing in its own pattern?',
      'Hint 2: Write down the differences: +1, +2, +3, ... What number should come next in that list of differences?',
    ],
    wrongExplanations: {
      A: 'This would be the answer if the gap stayed at +2 the whole time (16 + 2 = 18), but the gaps are actually growing by 1 each time, not staying the same.',
      B: 'This would be correct if the next gap were +3 again, but each gap grows by one more than the last, so the next gap should be +4, not +3.',
      D: 'This is what you get if you jump the gap by +5 instead of +4. The gaps go +1, +2, +3, so the next one should be +4, one more than the last gap, not two more.',
    },
    challenge: {
      question: 'What is the missing number?\n2, 3, 5, 8, ___',
      visual: 'pattern:2,3,5,8,?',
      options: [
        { label: 'A', text: '10' },
        { label: 'B', text: '11' },
        { label: 'C', text: '12' },
        { label: 'D', text: '13' },
      ],
      answer: 'C',
      explanation:
        'The gaps between the numbers are +1 (2 to 3), +2 (3 to 5), and +3 (5 to 8). Each gap grows by 1, so the next gap should be +4. That gives 8 + 4 = 12.',
    },
  },
  {
    id: 2,
    topic: 'Word Problems',
    difficulty: 'Medium',
    objective:
      'Use the idea of overlapping groups (like a Venn diagram) to find how many items belong to only one group.',
    question:
      'Apple Juice & Orange Juice\nIn a class of 20 students, 12 like Apple juice and 10 like Orange juice. If 5 students like both, how many students like only Apple juice?',
    visual: 'bars:Apple Juice=12,Orange Juice=10,Both=5',
    options: [
      { label: 'A', text: '5' },
      { label: 'B', text: '7' },
      { label: 'C', text: '12' },
      { label: 'D', text: '15' },
    ],
    answer: 'B',
    explanation:
      "The number 12 counts ALL the students who like apple juice — including the 5 who also like orange juice. To find students who like ONLY apple juice, we need to remove those 5 'both' students from the apple juice group. So we calculate 12 - 5 = 7. Those 7 students like apple juice but NOT orange juice.",
    analogy:
      "Imagine two soccer teams' fan groups that overlap. If 12 kids cheer for the Lions (some of them ALSO cheer for the Tigers), and 5 of those kids cheer for both teams, then only 12 - 5 = 7 kids are Lions-only fans who don't care about the Tigers at all.",
    trick:
      "💡 Math Trick: When two groups overlap, the people counted in 'both' get counted twice. To find a group that's 'only' one thing, subtract the overlap from that group's total.",
    hints: [
      'Hint 1: The 12 students who like apple juice include some students who ALSO like orange juice. Think about how to separate those two groups.',
      'Hint 2: Start with the total apple juice fans (12), then subtract the students counted in the overlap (those who like both).',
    ],
    wrongExplanations: {
      A: "This is just the number of students who like BOTH juices, not the number who like ONLY apple juice. The question asks about students who like apple juice but NOT orange juice.",
      C: 'This is the total number of students who like apple juice (including those who also like orange juice). To find students who like ONLY apple juice, you still need to subtract the 5 who like both.',
      D: 'This comes from adding 10 + 5 = 15, mixing up numbers from the orange juice group instead of working with the apple juice group and its overlap.',
    },
    challenge: {
      question:
        'In a class of 25 students, 15 students play Soccer and 9 students play Basketball. If 4 students play both sports, how many students play only Soccer?',
      options: [
        { label: 'A', text: '4' },
        { label: 'B', text: '9' },
        { label: 'C', text: '11' },
        { label: 'D', text: '15' },
      ],
      answer: 'C',
      explanation:
        'The 15 soccer players include the 4 who also play basketball. To find students who play ONLY soccer, subtract the overlap: 15 - 4 = 11.',
    },
  },
  {
    id: 3,
    topic: 'Factors & Multiples',
    difficulty: 'Easy',
    objective:
      'Understand factor trees and recognize which numbers can be broken down further into smaller factors.',
    question:
      'Factor Tree for 20\nIn a factor tree for the number 20, if one branch is 2 and the other branch is 10, which branch can be broken down further into more "twigs"?',
    options: [
      { label: 'A', text: '2' },
      { label: 'B', text: '10' },
      { label: 'C', text: 'Both 2 and 10' },
      { label: 'D', text: 'Neither' },
    ],
    answer: 'B',
    explanation:
      "A factor tree keeps splitting numbers into smaller factors until every branch ends in a prime number (a number that can only be divided evenly by 1 and itself). The number 2 is already prime — it can't be split into smaller factors. But 10 is NOT prime, because 10 = 2 x 5. So the branch labeled 10 can be split again into two new twigs: 2 and 5.",
    analogy:
      "Think of a factor tree like splitting a chocolate bar into smaller and smaller pieces. A piece that's already the smallest possible size (like a single square, which is '2') can't be broken any further. But a bigger piece (like '10') can still be snapped into two smaller pieces.",
    trick:
      "💡 Math Trick: A number can be split further in a factor tree ONLY if it is NOT a prime number. Quick primes to remember: 2, 3, 5, 7, 11, 13. If you see one of these, that branch is done!",
    hints: [
      'Hint 1: A number can only branch further if it is NOT a prime number (a prime number can only be divided by 1 and itself).',
      'Hint 2: Check each branch: is 2 prime? Is 10 prime? Try to find two smaller numbers that multiply to make 10.',
    ],
    wrongExplanations: {
      A: '2 is a prime number — the only numbers that multiply to give 2 are 1 and 2 itself. Since factor trees don\'t use 1, the branch "2" is already finished and cannot split further.',
      C: '2 cannot be broken down further because it is prime, so it is incorrect to say BOTH branches can split. Only the branch that is not prime (10) can be broken down again.',
      D: 'At least one branch CAN be broken down further. Since 10 = 2 x 5, the "10" branch can still split into two new twigs.',
    },
    challenge: {
      question:
        'In a factor tree for the number 18, one branch is 3 and the other branch is 6. Which branch can be broken down further?',
      options: [
        { label: 'A', text: '3' },
        { label: 'B', text: '6' },
        { label: 'C', text: 'Both 3 and 6' },
        { label: 'D', text: 'Neither' },
      ],
      answer: 'B',
      explanation:
        '3 is a prime number, so it cannot be split into smaller factors. But 6 is not prime — 6 = 2 x 3, so the branch labeled 6 can split further into two new twigs: 2 and 3.',
    },
  },
  {
    id: 4,
    topic: 'Fractions',
    difficulty: 'Easy',
    objective: "Multiply two fractions and understand what 'a fraction of a fraction' means.",
    question:
      'Half of a Half\nIf you have 1/2 of a chocolate bar and you multiply it by 1/2 (finding "half of a half"), how much of the original bar do you have now?',
    visual: 'fractionGrid:1/2|1/2',
    options: [
      { label: 'A', text: '1/2' },
      { label: 'B', text: '1/4' },
      { label: 'C', text: '1' },
      { label: 'D', text: '1/8' },
    ],
    answer: 'B',
    explanation:
      "When you multiply two fractions, you multiply the top numbers (numerators) together, and multiply the bottom numbers (denominators) together. So 1/2 x 1/2 = (1x1) / (2x2) = 1/4. This makes sense: if you cut a chocolate bar in half, and then cut THAT half piece in half again, you're left with a piece that is just 1/4 of the whole original bar.",
    analogy:
      "Imagine a chocolate bar split into 2 equal pieces — you take one piece (that's 1/2). Now break that piece in half again. Each tiny piece is now only 1/4 of the original whole bar, because the whole bar would need 4 of these tiny pieces to be complete.",
    trick:
      "💡 Math Trick: To multiply fractions, just multiply straight across — top times top, bottom times bottom. No need to find common denominators like with addition!",
    hints: [
      'Hint 1: To multiply two fractions, you do NOT need a common denominator — there is a simpler, more direct way.',
      'Hint 2: Multiply the two top numbers together to get the new top number, and multiply the two bottom numbers together to get the new bottom number.',
    ],
    wrongExplanations: {
      A: "This would be the answer if 'half of a half' just stayed the same size, but taking a fraction OF another fraction makes the piece smaller, not the same.",
      C: "This would mean the two halves combined to make the whole bar again, which is what you'd get if you ADDED 1/2 + 1/2, not multiplied them.",
      D: 'This is what you would get if you multiplied 1/2 x 1/2 x 1/2 (half of a half of a half), one extra step too many.',
    },
    challenge: {
      question: 'What is 1/3 of 1/2 of a pizza?',
      visual: 'fractionGrid:1/3|1/2',
      options: [
        { label: 'A', text: '1/5' },
        { label: 'B', text: '1/6' },
        { label: 'C', text: '2/3' },
        { label: 'D', text: '1/2' },
      ],
      answer: 'B',
      explanation:
        'To find 1/3 of 1/2, multiply the fractions: 1/3 x 1/2 = (1x1)/(3x2) = 1/6. So you would end up with 1/6 of the whole pizza.',
    },
  },
  {
    id: 5,
    topic: 'Place Value',
    difficulty: 'Easy',
    objective: 'Compare the value of digits that sit in different decimal place-value positions.',
    question:
      'Place Value in 0.77\nIn the number 0.77, the 7 on the left is in the tenths place and the 7 on the right is in the hundredths place. How much larger is the 7 on the left compared to the 7 on the right?',
    visual: 'bars:Tenths place (0.7)=70,Hundredths place (0.07)=7',
    options: [
      { label: 'A', text: '2 times larger' },
      { label: 'B', text: '10 times larger' },
      { label: 'C', text: '100 times larger' },
      { label: 'D', text: 'They are the same value' },
    ],
    answer: 'B',
    explanation:
      'The first 7 is in the tenths place, so it actually represents 0.7 (seven tenths). The second 7 is in the hundredths place, so it represents 0.07 (seven hundredths). If you compare 0.7 and 0.07, you can see that 0.7 is ten times bigger than 0.07, because 0.07 x 10 = 0.7. Every time you move one place to the left in place value, the value of the digit gets multiplied by 10.',
    analogy:
      "Think of a video game where coins in the 'tenths' bag are worth 10 points each, but coins in the 'hundredths' bag are only worth 1 point each. Even though both bags might have the same NUMBER of coins (7), the tenths bag is worth 10 times more total points!",
    trick:
      "💡 Math Trick: In our number system, every place value is exactly 10 times bigger than the place value directly to its right. So moving one spot left always means '10 times bigger.'",
    hints: [
      'Hint 1: Even though both digits are 7, they are not in the same place value position, so they don\'t represent the same amount.',
      'Hint 2: Write out what each 7 actually stands for: the first one means "7 tenths" (0.7) and the second means "7 hundredths" (0.07). Compare those two values.',
    ],
    wrongExplanations: {
      A: "This might seem tempting if you're thinking of a small jump, but moving one place value position to the left always multiplies the value by 10, not by 2.",
      C: 'This would be true if the digits were two place values apart (like comparing the tenths place to the thousandths place), but here they are only ONE place value apart, so the difference is a factor of 10, not 100.',
      D: 'Even though the digit "7" looks the same in both spots, its VALUE depends on its position. A 7 in the tenths place is worth much more than a 7 in the hundredths place.',
    },
    challenge: {
      question:
        'In the number 5.55, how much larger is the 5 in the ones place compared to the 5 in the tenths place?',
      options: [
        { label: 'A', text: '5 times larger' },
        { label: 'B', text: '10 times larger' },
        { label: 'C', text: '100 times larger' },
        { label: 'D', text: 'They are the same' },
      ],
      answer: 'B',
      explanation:
        'The first 5 is in the ones place, worth 5. The second 5 is in the tenths place, worth 0.5. Since 0.5 x 10 = 5, the ones-place digit is 10 times larger than the tenths-place digit, because moving one place to the left always multiplies the value by 10.',
    },
  },
  {
    id: 6,
    topic: 'Factors & Multiples',
    difficulty: 'Medium',
    objective: 'Tell the difference between multiples and factors of a number.',
    question:
      'Multiple of 15, Not a Factor of 30\nWhich of these numbers is a multiple of 15 but NOT a factor of 30?',
    options: [
      { label: 'A', text: '15' },
      { label: 'B', text: '30' },
      { label: 'C', text: '45' },
      { label: 'D', text: '5' },
    ],
    answer: 'C',
    explanation:
      "First, let's check which numbers are multiples of 15 (numbers you get by multiplying 15 by a whole number: 15, 30, 45, 60...). All of 15, 30, and 45 are multiples of 15, but 5 is not. Now let's check which of those are factors of 30 (numbers that divide evenly into 30). 30 / 15 = 2, so 15 is a factor of 30. 30 / 30 = 1, so 30 is a factor of 30. But 30 / 45 is less than 1, so 45 does NOT divide evenly into 30 — it's too big! That makes 45 a multiple of 15 that is NOT a factor of 30.",
    analogy:
      "Think of multiples like a song playing on repeat — 15, 30, 45, 60 are all 'replays' of 15. Factors are like ingredients that fit perfectly inside a recipe for 30 (like 1, 2, 3, 5, 6, 10, 15, 30). 45 is a 'replay' of 15, but it's too big to be an ingredient that fits inside 30.",
    trick:
      "💡 Math Trick: Multiples of a number are always equal to or BIGGER than that number (and keep going forever). Factors of a number are always equal to or SMALLER than that number. If a number is bigger than 30, it can never be a factor of 30!",
    hints: [
      'Hint 1: Remember, multiples of 15 keep going forever (15, 30, 45, 60, ...), but factors of 30 are a short, limited list of numbers that divide evenly into 30.',
      'Hint 2: List the multiples of 15 first, then check each one: does it divide evenly into 30? A number bigger than 30 can never be a factor of 30.',
    ],
    wrongExplanations: {
      A: '15 is indeed a multiple of 15 (15 x 1 = 15), but it is ALSO a factor of 30, since 30 ÷ 15 = 2 with no remainder. Since 15 IS a factor of 30, it does not match what the question is asking for.',
      B: '30 is a multiple of 15 (15 x 2 = 30), but it is also a factor of 30, since every number is a factor of itself (30 ÷ 30 = 1). So 30 does not fit what the question is looking for.',
      D: '5 is a factor of 30 (30 ÷ 5 = 6), but 5 is NOT a multiple of 15 — multiples of 15 are 15, 30, 45 and so on, and 5 is smaller than 15, so it can\'t be one of its multiples.',
    },
    challenge: {
      question: 'Which of these numbers is a multiple of 6 but NOT a factor of 24?',
      options: [
        { label: 'A', text: '6' },
        { label: 'B', text: '12' },
        { label: 'C', text: '24' },
        { label: 'D', text: '36' },
      ],
      answer: 'D',
      explanation:
        '36 is a multiple of 6 (6 x 6 = 36), but 24 ÷ 36 is less than 1, so 36 cannot be a factor of 24 — it is too big. The numbers 6, 12, and 24 are all both multiples of 6 AND factors of 24.',
    },
  },
  {
    id: 7,
    topic: 'Geometry',
    difficulty: 'Easy',
    objective: 'Find a complementary angle that adds with another angle to make 90°.',
    question:
      'Complementary Angles\nTwo angles are "complementary" if they add up to exactly 90 degrees. If Angle A is 30 degrees, what must Angle B be to be its complement?',
    visual: 'angle:30|60',
    options: [
      { label: 'A', text: '60 degrees' },
      { label: 'B', text: '150 degrees' },
      { label: 'C', text: '70 degrees' },
      { label: 'D', text: '90 degrees' },
    ],
    answer: 'A',
    explanation:
      "Complementary angles always add up to exactly 90 degrees, like the corner of a square piece of paper. If Angle A is 30 degrees, we need to find what number, when added to 30, equals 90. We can write this as 30 + Angle B = 90. To solve, subtract: 90 - 30 = 60. So Angle B must be 60 degrees. Let's check: 30 + 60 = 90. ✓",
    analogy:
      "Think of a 90-degree corner like a slice of a basketball court that forms a perfect right angle. If one player stands so their angle from the corner takes up 30 degrees of that corner, the remaining space for the second player must be exactly 60 degrees to fill the whole 90-degree corner.",
    trick:
      "💡 Math Trick: For complementary angles, always subtract the angle you know from 90. For supplementary angles (which add to 180), subtract from 180 instead. Keep these two numbers — 90 and 180 — in your memory toolbox!",
    hints: [
      'Hint 1: Complementary means the two angles together make a perfect right angle (like the corner of a book).',
      'Hint 2: Set up the equation 30 + Angle B = 90, and figure out what to subtract from 90 to find Angle B.',
    ],
    wrongExplanations: {
      B: 'This is the answer for SUPPLEMENTARY angles, which add up to 180 degrees (180 - 30 = 150), not complementary angles, which add up to 90 degrees.',
      C: 'This would be correct if complementary angles added up to 100 degrees (100 - 30 = 70), but the rule for complementary angles is that they add up to 90 degrees, not 100.',
      D: 'This is the TOTAL that the two angles need to add up to (90 degrees), not the missing angle itself. Angle B needs to be 90 minus Angle A, not 90 itself.',
    },
    challenge: {
      question: 'Two angles are complementary. If Angle X is 55 degrees, what is the measure of Angle Y?',
      visual: 'angle:55|35',
      options: [
        { label: 'A', text: '35 degrees' },
        { label: 'B', text: '45 degrees' },
        { label: 'C', text: '125 degrees' },
        { label: 'D', text: '55 degrees' },
      ],
      answer: 'A',
      explanation:
        'Complementary angles add up to 90 degrees. So Angle Y = 90 - 55 = 35 degrees. Check: 55 + 35 = 90. ✓',
    },
  },
  {
    id: 8,
    topic: 'Algebra',
    difficulty: 'Hard',
    objective:
      'Set up and solve a system with two unknowns using a total count and a total of items made of those parts.',
    question:
      'Bicycles and Tricycles\nA toy store has 25 cycles on display. Some are bicycles (2 wheels) and some are tricycles (3 wheels). If there are a total of 60 wheels, how many tricycles are there?',
    options: [
      { label: 'A', text: '10' },
      { label: 'B', text: '15' },
      { label: 'C', text: '5' },
      { label: 'D', text: '12' },
    ],
    answer: 'A',
    explanation:
      "Let's start by imagining ALL 25 cycles are bicycles. That would give us 25 x 2 = 50 wheels. But we need 60 wheels — that's 60 - 50 = 10 wheels short! Now, every time we swap one bicycle for one tricycle, we ADD exactly 1 extra wheel (because a tricycle has 1 more wheel than a bicycle: 3 - 2 = 1). Since we need 10 extra wheels, we must swap 10 bicycles for 10 tricycles. Let's check: 15 bicycles x 2 wheels = 30, plus 10 tricycles x 3 wheels = 30. Total = 30 + 30 = 60 wheels. ✓",
    analogy:
      "Imagine you have 25 toy boxes, and each box normally holds 2 candies, but some special boxes hold 3 candies instead. If all 25 boxes held 2 candies, you'd have 50 candies — but you actually have 60. Each 'special' box adds just 1 extra candy, so you need 10 special boxes to add the missing 10 candies.",
    trick:
      "💡 Math Trick: For these 'two types of items' problems, first pretend ALL items are the SMALLER-count type. Find the difference from the real total, then divide by the EXTRA amount each special item adds — that tells you how many special items there are.",
    hints: [
      'Hint 1: Try imagining that every single cycle is a bicycle first, and see how many wheels that would give you in total.',
      'Hint 2: Find the difference between that imaginary total and the real total of 60 wheels. Each tricycle adds just 1 extra wheel compared to a bicycle — use that to find how many tricycles there are.',
    ],
    wrongExplanations: {
      B: "This would be the number of BICYCLES, not tricycles, if there are 10 tricycles. It's easy to mix up which count goes with which type of cycle.",
      C: 'This is too few tricycles — if there were only 5 tricycles and 20 bicycles, the total wheels would be (20x2) + (5x3) = 40 + 15 = 55 wheels, not 60.',
      D: "If there were 12 tricycles and 13 bicycles, the total wheels would be (13x2)+(12x3)=26+36=62, which is too many wheels — 2 more than the 60 we need.",
    },
    challenge: {
      question:
        'A farmer has 18 animals in a field — some are chickens (2 legs) and some are cows (4 legs). If there are 50 legs total, how many cows are there?',
      options: [
        { label: 'A', text: '5' },
        { label: 'B', text: '7' },
        { label: 'C', text: '9' },
        { label: 'D', text: '13' },
      ],
      answer: 'B',
      explanation:
        'If all 18 animals were chickens, there would be 18 x 2 = 36 legs — that is 50 - 36 = 14 legs short. Each cow has 2 more legs than a chicken (4 - 2 = 2), so each swap from chicken to cow adds 2 legs. We need 14 extra legs, so 14 / 2 = 7 cows.',
    },
  },
  {
    id: 9,
    topic: 'Word Problems',
    difficulty: 'Medium',
    objective: 'Work backwards from a final equal amount to find an original quantity.',
    question:
      'Apples in Three Baskets\nThere were 45 apples distributed among three baskets. After 3 apples were eaten from the first basket, 5 from the second, and 7 from the third, all baskets had an equal number of apples left. How many apples were in the third basket at first?',
    visual: 'bars:Basket 1=13,Basket 2=15,Basket 3=17',
    options: [
      { label: 'A', text: '10' },
      { label: 'B', text: '17' },
      { label: 'C', text: '15' },
      { label: 'D', text: '12' },
    ],
    answer: 'B',
    explanation:
      'First, find the total number of apples eaten: 3 + 5 + 7 = 15 apples eaten in total. Since the baskets started with 45 apples combined, there are 45 - 15 = 30 apples left in total. Because all three baskets ended up with an EQUAL amount, divide 30 by 3 baskets: 30 / 3 = 10 apples left in each basket. Now, work backwards for the third basket: it had 10 apples left AFTER 7 were eaten, so it must have started with 10 + 7 = 17 apples.',
    analogy:
      'Imagine three friends each start with a pile of trading cards. Some cards get traded away from each pile (different amounts from each), but afterward everyone ends up with the SAME number of cards left. To find out how many cards a friend started with, you take their final equal pile and add back the cards that were traded away from just their pile.',
    trick:
      "💡 Math Trick: When a problem says amounts END UP equal, first find the TOTAL remaining and divide by the number of groups to get that equal final amount. Then add back whatever was removed from each individual group to find its starting amount.",
    hints: [
      'Hint 1: Figure out the total number of apples remaining across all three baskets after the eating happens, then think about how that total splits evenly.',
      'Hint 2: Once you know how many apples are in EACH basket at the end (since they\'re all equal), add back the 7 apples that were eaten from the third basket to find its starting amount.',
    ],
    wrongExplanations: {
      A: 'This is the EQUAL final amount that ended up in each basket (10 apples), not the original starting amount of the third basket. You still need to add back the 7 apples that were eaten from it.',
      C: 'This number comes from mixing up which basket lost how many apples — perhaps adding 10 + 5 (the second basket\'s eaten amount) instead of 10 + 7 (the third basket\'s eaten amount).',
      D: 'This could come from a small arithmetic slip, like computing 45 - 15 = 30, then making an error finding 30/3, or adding the wrong numbers together at the end.',
    },
    challenge: {
      question:
        'There were 60 marbles split between two jars. After 8 marbles were removed from Jar 1 and 12 marbles were removed from Jar 2, both jars had an equal number of marbles left. How many marbles were in Jar 2 at first?',
      options: [
        { label: 'A', text: '20' },
        { label: 'B', text: '32' },
        { label: 'C', text: '28' },
        { label: 'D', text: '40' },
      ],
      answer: 'B',
      explanation:
        'Total removed = 8 + 12 = 20, so 60 - 20 = 40 marbles remain in total. Since both jars end up equal, each jar has 40 / 2 = 20 marbles left. Jar 2 started with 20 + 12 = 32 marbles.',
    },
  },
  {
    id: 10,
    topic: 'Geometry',
    difficulty: 'Medium',
    objective: 'Visualize a 3D cube made of unit cubes and figure out how many remain after removing a layer.',
    question:
      'The 3x3x3 Cube\nA large cube is made of 27 small unit cubes (a 3x3x3 block: a top layer, a middle layer, and a bottom layer, each a 3x3 grid of 9 cubes). If you remove all the cubes that form the very top layer, how many cubes are left in the structure?',
    visual: 'cube:3|removeTop',
    options: [
      { label: 'A', text: '9' },
      { label: 'B', text: '18' },
      { label: 'C', text: '20' },
      { label: 'D', text: '12' },
    ],
    answer: 'B',
    explanation:
      'The whole cube is made up of 27 small cubes, arranged as 3 layers stacked on top of each other, each layer being a 3x3 grid. Each 3x3 layer has 3 x 3 = 9 small cubes. The question tells us to remove the entire top layer, which is 9 cubes. So we subtract: 27 - 9 = 18 cubes are left (the middle and bottom layers).',
    analogy:
      "Picture a stack of 3 pancakes, where each pancake is actually made of 9 little square pieces (a 3x3 grid). If you take the whole top pancake away, you remove 9 pieces, leaving the 2 pancakes underneath — which together have 18 pieces.",
    trick:
      "💡 Math Trick: For 3D cube problems, figure out how many small cubes are in ONE layer first (length x width), then multiply by the number of layers to get the total — and subtract layers the same way!",
    hints: [
      'Hint 1: Think about how many small cubes make up just ONE layer of the big cube (it\'s a 3x3 square grid).',
      'Hint 2: Find how many cubes are in one layer, then subtract that amount from the total of 27 to find what\'s left after removing the top layer.',
    ],
    wrongExplanations: {
      A: 'This is the number of cubes that were REMOVED (the top layer itself, 3x3=9), not the number that remain.',
      C: 'This would be correct if only 7 cubes were removed, but a full 3x3 layer has 9 cubes, so 27 - 9 = 18, not 20.',
      D: 'This would be the answer if you removed TWO layers (18 cubes) instead of just one, leaving only 27 - 18 = 9... but even that doesn\'t match 12. This answer likely comes from a miscount of how many cubes are in a layer.',
    },
    challenge: {
      question:
        'A cube is built from 27 small unit cubes, arranged as a 3x3x3 block (a top, middle, and bottom layer, each a 3x3 grid of 9 cubes). If you remove the entire top layer, how many small cubes were REMOVED?',
      visual: 'cube:3|removeTop',
      options: [
        { label: 'A', text: '18' },
        { label: 'B', text: '9' },
        { label: 'C', text: '27' },
        { label: 'D', text: '6' },
      ],
      answer: 'B',
      explanation:
        'The top layer of the 3x3x3 cube is a 3x3 grid, which contains 3 x 3 = 9 small cubes. So removing the entire top layer removes exactly 9 cubes.',
    },
  },
  {
    id: 11,
    topic: 'Place Value',
    difficulty: 'Medium',
    objective: 'Count digit occurrences across a range of numbers systematically.',
    question: 'Digit 0 from 1 to 100\nHow many times does the digit 0 appear in the numbers from 1 to 100?',
    options: [
      { label: 'A', text: '9' },
      { label: 'B', text: '10' },
      { label: 'C', text: '11' },
      { label: 'D', text: '12' },
    ],
    answer: 'C',
    explanation:
      "Let's go through carefully. The numbers 1-9 have no zeros at all. Looking at 10, 20, 30, 40, 50, 60, 70, 80, 90 — each of these has exactly ONE zero (in the ones place), and there are 9 such numbers, giving us 9 zeros so far. Now look at 100 — it has TWO zeros! Adding those: 9 + 2 = 11 zeros total.",
    analogy:
      "Imagine you're searching through a row of 100 lockers, looking for how many times the number '0' is painted on any locker door. You'd find one '0' on lockers 10, 20, 30... all the way to 90 (that's 9 lockers with one zero each), and locker 100 has TWO zeros painted on its door — so don't forget to count both!",
    trick:
      "💡 Math Trick: When counting digits across a range of numbers, go place-value by place-value (ones, tens, hundreds) and don't forget that some numbers (like 100) can contain MORE THAN ONE of the digit you're counting!",
    hints: [
      "Hint 1: Don't just count how many NUMBERS contain a 0 — some numbers might have the digit 0 appear more than once!",
      'Hint 2: Count the zeros in 10, 20, 30, ..., 90 first (one zero each), then look carefully at the number 100 — how many zeros does IT have by itself?',
    ],
    wrongExplanations: {
      A: 'This counts only the zeros in 10, 20, 30, ..., 90 (nine zeros total) but forgets to count the TWO zeros that appear in the number 100.',
      B: 'This counts the 9 zeros from the multiples of ten (10-90) plus only ONE of the two zeros in 100, missing the second zero in 100.',
      D: 'This overcounts by one — perhaps by double-counting one of the multiples of ten, or by miscounting the zeros in 100 as three instead of two.',
    },
    challenge: {
      question: 'How many times does the digit 5 appear in the numbers from 1 to 60?',
      options: [
        { label: 'A', text: '6' },
        { label: 'B', text: '15' },
        { label: 'C', text: '16' },
        { label: 'D', text: '7' },
      ],
      answer: 'C',
      explanation:
        'Numbers with 5 in the ones place: 5, 15, 25, 35, 45, 55 — that\'s 6 numbers, giving 6 fives. Numbers with 5 in the tens place: 50, 51, 52, 53, 54, 55, 56, 57, 58, 59 — that\'s 10 numbers, giving 10 more fives. Note that 55 has two 5s, and it\'s already counted once in each group, so the total is 6 + 10 = 16.',
    },
  },
  {
    id: 12,
    topic: 'Word Problems',
    difficulty: 'Hard',
    objective:
      "Track changing amounts step-by-step and recognize when an answer doesn't actually depend on an unknown quantity.",
    question:
      'Fruits in Two Baskets\nTwo baskets each contain 35 apples. A chef uses some apples from Basket A to bake a pie. Later, he removes as many apples from Basket B as are left remaining in Basket A. How many total apples are now left, combined across both baskets?',
    options: [
      { label: 'A', text: '70' },
      { label: 'B', text: '35' },
      { label: 'C', text: '0' },
      { label: 'D', text: 'Cannot be determined without knowing how many were taken' },
    ],
    answer: 'B',
    explanation:
      'Let\'s call the number of apples used from Basket A "x" (we don\'t know this number, and that\'s okay!). After baking, Basket A has 35 - x apples left. The chef then removes that SAME amount, (35 - x), from Basket B. So Basket B now has 35 - (35 - x) = x apples left. Now add up both baskets: Basket A has (35 - x) and Basket B has x. Adding them together: (35 - x) + x = 35. The "x" parts cancel out completely, so no matter what x was, the total is always 35!',
    analogy:
      "Imagine you and a friend each start with 35 trading cards. You give away some cards to your little sibling — let's call that amount 'x'. Then your friend gives away cards too, but exactly enough so they're left with the same number YOU gave away. No matter how many cards 'x' was, your combined total will always come back to 35 — because whatever one of you loses, the other ends up keeping that same amount!",
    trick:
      "💡 Math Trick: When a tricky word problem seems to be missing information, try using a placeholder letter (like x) for the unknown amount and see if it cancels out in the end. Sometimes the answer doesn't depend on the unknown at all!",
    hints: [
      "Hint 1: You don't actually need to know the exact number of apples the chef used — try giving that unknown number a name, like 'x', and see what happens.",
      "Hint 2: Write Basket A as (35 - x) and figure out what Basket B becomes after losing (35 - x) apples. Then add the two baskets together and see if the x's cancel out.",
    ],
    wrongExplanations: {
      A: 'This would be the total if NO apples were removed at all (35 + 35 = 70), but apples WERE removed from both baskets, so the total must be smaller than the original 70.',
      C: "This would only happen if both baskets ended up completely empty, but that's not what the problem describes — the apples removed from Basket B are based on what's LEFT in Basket A, not on emptying everything.",
      D: "It might seem like you need to know 'x' to solve this, but if you work through the algebra, the unknown amount cancels out completely — the total always comes out to 35, no matter what x is!",
    },
    challenge: {
      question:
        'Two jars each start with 50 marbles. Some marbles are removed from Jar X. Then, the same number of marbles that remain in Jar X are removed from Jar Y. What is the combined total of marbles left in both jars?',
      options: [
        { label: 'A', text: '0' },
        { label: 'B', text: '50' },
        { label: 'C', text: '100' },
        { label: 'D', text: 'Cannot be determined' },
      ],
      answer: 'B',
      explanation:
        "If 'x' marbles are removed from Jar X, it has (50 - x) left. Jar Y then loses (50 - x) marbles, leaving it with 50 - (50 - x) = x marbles. Adding both jars: (50 - x) + x = 50. The unknown cancels out, so the total is always 50.",
    },
  },
  {
    id: 13,
    topic: 'Logic',
    difficulty: 'Medium',
    objective: 'Reason about how a mirror reverses the left-to-right order of symbols.',
    question:
      'Mirror Clock\nA digital clock shows the time 12:05. If you look at this display in a mirror, the order of all the characters gets reversed left-to-right (so the rightmost character becomes the leftmost). Which digit will appear on the far left of the reflection?',
    visual: 'clock:12:05',
    options: [
      { label: 'A', text: '1' },
      { label: 'B', text: '2' },
      { label: 'C', text: '0' },
      { label: 'D', text: '5' },
    ],
    answer: 'D',
    explanation:
      'The clock displays the characters "1", "2", ":", "0", "5" in that order from left to right. A mirror flips the ENTIRE order from left to right, like reading the display backwards. So the new order becomes "5", "0", ":", "2", "1". The character that is now on the FAR LEFT is the one that was originally on the FAR RIGHT — which is the digit "5".',
    analogy:
      "Think of the clock display as a line of 5 kids standing in a row, each holding up a sign with one character. When they all turn around to face a mirror, the kid who was standing at the very right end of the line now appears to be at the very left end in the reflection — because mirrors flip left and right!",
    trick:
      "💡 Math Trick: For mirror-reversal puzzles, just imagine reading the original display backwards (right to left becomes left to right). Whatever character was LAST becomes FIRST!",
    hints: [
      'Hint 1: A mirror doesn\'t change what each character looks like as much as it changes the ORDER the characters appear in — think about which end becomes which.',
      'Hint 2: Write out the characters of "12:05" in order, then reverse that whole order (read it backwards) to see what the mirror shows.',
    ],
    wrongExplanations: {
      A: 'This is the digit that was ORIGINALLY on the far left (in "12:05"), but a mirror reverses the order, so the far-left position changes to a different character.',
      B: 'This is the second character in the original time, but mirrors swap the entire order from front to back — the far-left spot in the reflection comes from the far-RIGHT of the original, not the second position.',
      C: 'This is the second-to-last character in "12:05" — close to the answer, but the mirror puts the very LAST character (the rightmost one) into the leftmost position, not the second-to-last.',
    },
    challenge: {
      question:
        'A digital clock shows 9:38. If you look at this display in a mirror (which reverses the order of all characters left-to-right), what character will appear on the FAR RIGHT of the reflection?',
      options: [
        { label: 'A', text: '9' },
        { label: 'B', text: '8' },
        { label: 'C', text: ':' },
        { label: 'D', text: '3' },
      ],
      answer: 'A',
      explanation:
        'The display shows the characters "9", ":", "3", "8" from left to right. A mirror reverses this entire order to "8", "3", ":", "9". The character now on the far RIGHT is the one that was originally on the far LEFT — which is "9".',
    },
  },
  {
    id: 14,
    topic: 'Algebra',
    difficulty: 'Hard',
    objective: 'Use a chain of ratios to divide a total amount among three people.',
    question:
      'Dividing 1100 Marbles\nDivide 1100 marbles between Alex, Ben, and Charlie. Alex gets four times as many as Ben, and Ben gets twice as many as Charlie. How many marbles does Alex get?',
    visual: 'bars:Charlie=100,Ben=200,Alex=800',
    options: [
      { label: 'A', text: '100' },
      { label: 'B', text: '200' },
      { label: 'C', text: '800' },
      { label: 'D', text: '900' },
    ],
    answer: 'C',
    explanation:
      'Let\'s use "c" to represent Charlie\'s marbles. Since Ben gets twice as many as Charlie, Ben = 2 x c = 2c. Since Alex gets four times as many as Ben, Alex = 4 x (2c) = 8c. Now add up all three shares: Charlie (c) + Ben (2c) + Alex (8c) = 11c, and this total equals 1100 marbles. So 11c = 1100, which means c = 1100 / 11 = 100. That means Charlie gets 100, Ben gets 2 x 100 = 200, and Alex gets 8 x 100 = 800. Check: 100 + 200 + 800 = 1100. ✓',
    analogy:
      "Imagine three friends collecting points in a video game, where the points are linked in a chain: Ben always has exactly 2 times Charlie's points, and Alex always has exactly 4 times Ben's points. If you know the TOTAL points scored by all three, you can break it into 'Charlie units' — Charlie has 1 unit, Ben has 2 units, and Alex has 8 units (since 4 x 2 = 8), for 11 units total.",
    trick:
      "💡 Math Trick: For chained ratio problems ('A is X times B, and B is Y times C'), express everything in terms of the SMALLEST person's share using one letter. Multiply through the chain to find each person's 'share count', add all shares together, and divide the total by that sum.",
    hints: [
      'Hint 1: Try expressing Ben\'s and Alex\'s amounts in terms of Charlie\'s amount — since Ben depends on Charlie, and Alex depends on Ben.',
      'Hint 2: If Charlie has "c" marbles, write Ben as 2c and Alex as 4 times Ben (which becomes a number times c). Add all three together, set equal to 1100, and solve for c first.',
    ],
    wrongExplanations: {
      A: 'This is Charlie\'s share (100 marbles), not Alex\'s. Alex actually gets 8 times this amount, since Alex = 4 x Ben = 4 x (2 x Charlie) = 8 x Charlie.',
      B: 'This is Ben\'s share (200 marbles), not Alex\'s. Remember, Alex gets 4 TIMES as many as Ben, so Alex\'s share should be 4 x 200 = 800, not 200 itself.',
      D: 'This doesn\'t match any of the three correct shares (100, 200, 800) — it might come from an arithmetic slip while dividing 1100 by 11 or while multiplying through the chain of ratios.',
    },
    challenge: {
      question:
        'Divide 900 stickers between three friends: Maya, Noah, and Priya. Maya gets three times as many as Noah, and Noah gets twice as many as Priya. How many stickers does Maya get?',
      options: [
        { label: 'A', text: '100' },
        { label: 'B', text: '200' },
        { label: 'C', text: '300' },
        { label: 'D', text: '600' },
      ],
      answer: 'D',
      explanation:
        'Let Priya = p. Then Noah = 2p, and Maya = 3 x Noah = 3 x (2p) = 6p. Adding all shares together: p + 2p + 6p = 9p, and this equals 900, so p = 900 / 9 = 100. That means Priya = 100, Noah = 2 x 100 = 200, and Maya = 6 x 100 = 600. Check: 100 + 200 + 600 = 900. ✓',
    },
  },
  {
    id: 15,
    topic: 'Fractions',
    difficulty: 'Medium',
    objective: 'Compare fractions of the same whole by converting each to a matching number of pieces.',
    question:
      'Pizza Slices\nA pizza was cut into 24 slices. Team A ate 1/4 of the pizza, Team B ate 1/3, and Team C ate 3/8. Which team ate the most slices?',
    visual: 'bars:Team A=6,Team B=8,Team C=9',
    options: [
      { label: 'A', text: 'Team A' },
      { label: 'B', text: 'Team B' },
      { label: 'C', text: 'Team C' },
      { label: 'D', text: 'They all ate the same amount' },
    ],
    answer: 'C',
    explanation:
      'Since the whole pizza has 24 slices, we can turn each fraction into an actual NUMBER of slices. Team A ate 1/4 of 24, which is 24 / 4 = 6 slices. Team B ate 1/3 of 24, which is 24 / 3 = 8 slices. Team C ate 3/8 of 24: first find 1/8 of 24 (which is 24 / 8 = 3), then multiply by 3 to get 3 x 3 = 9 slices. Comparing 6, 8, and 9 slices, Team C ate the most with 9 slices.',
    analogy:
      'Imagine three friends each grab a fraction of a 24-piece chocolate box. It can be tricky to compare 1/4, 1/3, and 3/8 just by looking at them — but once you turn each fraction into an actual NUMBER of chocolates (6, 8, and 9), it becomes super easy to see who grabbed the most!',
    trick:
      "💡 Math Trick: When comparing fractions of the SAME whole amount, convert each fraction into an actual count by multiplying the fraction by the total. Comparing whole numbers is much easier than comparing fractions with different denominators!",
    hints: [
      'Hint 1: Comparing fractions like 1/4, 1/3, and 3/8 directly can be tricky since they have different denominators — but you know the TOTAL number of slices (24), so you can find an actual slice count for each team.',
      'Hint 2: Multiply each fraction by 24 (the total number of slices) to find how many actual slices each team ate, then compare those three numbers.',
    ],
    wrongExplanations: {
      A: 'Team A ate 1/4 of 24, which is 6 slices — but Team B ate 8 slices and Team C ate 9 slices, so Team A actually ate the LEAST, not the most.',
      B: 'Team B ate 1/3 of 24, which is 8 slices — that\'s more than Team A\'s 6, but Team C ate even more, with 9 slices. So Team B is not the team with the most.',
      D: 'The fractions 1/4, 1/3, and 3/8 are all DIFFERENT values, so when applied to the same 24-slice pizza, they give different slice counts (6, 8, and 9) — the teams did NOT all eat the same amount.',
    },
    challenge: {
      question:
        'A box of 36 crayons is shared among three art classes. Class X used 1/2 of the crayons, Class Y used 1/4, and Class Z used 1/6. Which class used the FEWEST crayons?',
      options: [
        { label: 'A', text: 'Class X' },
        { label: 'B', text: 'Class Y' },
        { label: 'C', text: 'Class Z' },
        { label: 'D', text: 'They all used the same amount' },
      ],
      answer: 'C',
      explanation:
        'Class X used 1/2 of 36 = 18 crayons. Class Y used 1/4 of 36 = 9 crayons. Class Z used 1/6 of 36 = 6 crayons. Comparing 18, 9, and 6, Class Z used the fewest crayons with just 6.',
    },
  },
  {
    id: 16,
    topic: 'Geometry',
    difficulty: 'Easy',
    objective: 'Calculate the perimeter of a rectangle after changing one of its dimensions.',
    question:
      'Rectangle Perimeter\nA rectangle has a length of 10 cm and a width of 6 cm. If you cut the length in half but keep the width the same, what is the new perimeter?',
    options: [
      { label: 'A', text: '16 cm' },
      { label: 'B', text: '22 cm' },
      { label: 'C', text: '11 cm' },
      { label: 'D', text: '32 cm' },
    ],
    answer: 'B',
    explanation:
      "First, let's find the new length. Cutting the original length of 10 cm in half gives us 10 / 2 = 5 cm. The width stays the same at 6 cm. The perimeter of a rectangle is the distance all the way around it, found using the formula: Perimeter = 2 x (length + width). Plugging in our new numbers: Perimeter = 2 x (5 + 6) = 2 x 11 = 22 cm.",
    analogy:
      "Think of a rectangular trampoline that's 10 feet long and 6 feet wide. If you swap it for a shorter trampoline that's only 5 feet long (half as long) but still 6 feet wide, you'd need new fencing all the way around it — that fencing would measure 22 feet, which is the new perimeter.",
    trick:
      "💡 Math Trick: Remember the perimeter formula as 'add the length and width, then double it' — Perimeter = 2 x (length + width). This works for ANY rectangle!",
    hints: [
      'Hint 1: First figure out the NEW length after cutting the original length in half — the width does not change.',
      'Hint 2: Use the perimeter formula: Perimeter = 2 x (length + width), plugging in the new length and the original width.',
    ],
    wrongExplanations: {
      A: 'This number doesn\'t match the correct dimensions. It might come from adding the new length and width in an unusual way, like 5+6+5=16, instead of using the perimeter formula 2 x (length + width).',
      C: 'This is the sum of the new length and width (5 + 6 = 11), but the perimeter formula requires you to DOUBLE this sum (multiply by 2) to go all the way around the rectangle, not just halfway.',
      D: 'This would be the perimeter if the length stayed at 10 cm (the ORIGINAL length) instead of being cut in half: 2 x (10+6) = 32. Remember, the problem says the length IS cut in half.',
    },
    challenge: {
      question:
        'A rectangle has a length of 14 cm and a width of 8 cm. If the width is doubled but the length stays the same, what is the new perimeter?',
      options: [
        { label: 'A', text: '44 cm' },
        { label: 'B', text: '60 cm' },
        { label: 'C', text: '36 cm' },
        { label: 'D', text: '28 cm' },
      ],
      answer: 'B',
      explanation:
        'Doubling the width gives 8 x 2 = 16 cm. The length stays at 14 cm. Using the perimeter formula: Perimeter = 2 x (14 + 16) = 2 x 30 = 60 cm.',
    },
  },
  {
    id: 17,
    topic: 'Geometry',
    difficulty: 'Medium',
    objective: 'Understand how multiplying the area of a square changes its side length and perimeter.',
    question:
      'Square Rug Area Quadrupled\nA square rug has a side length of 4 meters. If the area of the rug is quadrupled (multiplied by 4) to make a larger square rug, what will be the new perimeter?',
    options: [
      { label: 'A', text: '16 meters' },
      { label: 'B', text: '64 meters' },
      { label: 'C', text: '32 meters' },
      { label: 'D', text: '24 meters' },
    ],
    answer: 'C',
    explanation:
      "First, find the original area: a square with side 4 m has an area of 4 x 4 = 16 square meters. Quadrupling this area means multiplying by 4: 16 x 4 = 64 square meters. Now we need to find the side length of a NEW square with an area of 64 square meters. We need a number that multiplies by itself to give 64 — that's the square root of 64, which is 8 (because 8 x 8 = 64). So the new side length is 8 meters. Finally, the perimeter of a square is 4 x side length, so the new perimeter is 4 x 8 = 32 meters.",
    analogy:
      "Imagine a square garden bed that's 4 meters on each side. If you want to quadruple how much SPACE (area) it covers, you don't just make each side 4 times longer — you only need to DOUBLE each side! A square with sides of 8 meters has 4 times the area of one with sides of 4 meters (64 vs 16 square meters), and its fence (perimeter) would be 32 meters.",
    trick:
      "💡 Math Trick: If you multiply a square's AREA by 4, its SIDE LENGTH only doubles (multiplies by 2), because side x side = area, and 2 x 2 = 4. Always find the new side length first using a square root before calculating the new perimeter!",
    hints: [
      'Hint 1: Don\'t assume the perimeter is also multiplied by 4 — area and side length don\'t scale the same way! Find the new AREA first, then work out the new side length.',
      'Hint 2: New area = 16 x 4 = 64 square meters. What number multiplied by itself equals 64? That\'s your new side length — then use it to find the perimeter (4 x side).',
    ],
    wrongExplanations: {
      A: "This is the ORIGINAL perimeter (4 x 4 = 16 meters) — the perimeter of the rug BEFORE its area was quadrupled, not after.",
      B: 'This is the NEW AREA (64 square meters), not the perimeter. Don\'t mix up area (measured in square units) with perimeter (measured in regular length units)!',
      D: 'This would be the perimeter if the new side length were 6 meters (4 x 6 = 24). This might come from guessing that the side length increases by 2 meters (since the area was multiplied by 4), but really the side length only DOUBLES, from 4 to 8 meters.',
    },
    challenge: {
      question:
        'A square painting has a side length of 5 cm. If its area is quadrupled (multiplied by 4) for a poster version, what is the new side length of the poster?',
      options: [
        { label: 'A', text: '10 cm' },
        { label: 'B', text: '20 cm' },
        { label: 'C', text: '25 cm' },
        { label: 'D', text: '100 cm' },
      ],
      answer: 'A',
      explanation:
        'The original area is 5 x 5 = 25 square cm. Quadrupling gives 25 x 4 = 100 square cm. The new side length is the square root of 100, which is 10 cm (since 10 x 10 = 100).',
    },
  },
  {
    id: 18,
    topic: 'Ratios',
    difficulty: 'Hard',
    objective:
      'Understand inverse proportion: more workers working at the same rate means the same job takes less time.',
    question:
      'Chefs and Sandwiches\nA group of 4 chefs can prepare 100 sandwiches in 30 minutes, all working at the same steady rate. If the restaurant adds 2 more chefs (a total of 6), how many minutes will it take them to prepare the same 100 sandwiches?',
    options: [
      { label: 'A', text: '20 minutes' },
      { label: 'B', text: '45 minutes' },
      { label: 'C', text: '15 minutes' },
      { label: 'D', text: '25 minutes' },
    ],
    answer: 'A',
    explanation:
      'First, find the total amount of "chef-work" needed to make 100 sandwiches. With 4 chefs working for 30 minutes, the total work is 4 x 30 = 120 "chef-minutes" — this represents the total effort needed, no matter how many chefs share it. Now, if 6 chefs share that same 120 chef-minutes of work equally, each minute they complete 6 chef-minutes of work together. So the job takes 120 / 6 = 20 minutes.',
    analogy:
      "Imagine 4 friends raking a big yard full of leaves, and together it takes them 30 minutes. If 2 more friends join in to help (now 6 total), the SAME pile of leaves gets raked faster, because more hands are working on it at once. More workers on the same job means less time needed — that's called an 'inverse' relationship!",
    trick:
      "💡 Math Trick: For 'more workers, same job' problems, multiply the original number of workers by the original time to get the TOTAL work needed (in 'worker-minutes'). Then divide that total by the NEW number of workers to find the new time.",
    hints: [
      'Hint 1: Think about the TOTAL amount of work needed to make 100 sandwiches — this total stays the same no matter how many chefs are helping.',
      'Hint 2: Multiply the original chefs by the original time (4 x 30) to find the total "chef-minutes" of work. Then divide that total by the NEW number of chefs (6) to find the new time.',
    ],
    wrongExplanations: {
      B: 'This would be the answer if adding MORE chefs made the job take LONGER, but the opposite is true — more chefs working together means the job gets done FASTER, so the time should be LESS than 30 minutes, not more.',
      C: 'This would be correct if the restaurant had 8 chefs total (120 / 8 = 15), but the problem says 2 more chefs were added to the original 4, making 6 chefs total, not 8.',
      D: 'This number doesn\'t come from the correct relationship between chefs and time. Remember: total work (120 chef-minutes) stays constant, and you need to divide it by the actual new number of chefs (6), not by some other number.',
    },
    challenge: {
      question:
        '3 painters can paint a fence in 40 minutes, all working at the same rate. If 2 more painters join (5 total), how many minutes will it take to paint the same fence?',
      options: [
        { label: 'A', text: '20 minutes' },
        { label: 'B', text: '24 minutes' },
        { label: 'C', text: '16 minutes' },
        { label: 'D', text: '30 minutes' },
      ],
      answer: 'B',
      explanation:
        'Total work needed = 3 painters x 40 minutes = 120 "painter-minutes". With 5 painters sharing this work, the time needed is 120 / 5 = 24 minutes.',
    },
  },
  {
    id: 19,
    topic: 'Ratios',
    difficulty: 'Medium',
    objective: 'Use an equivalence ratio to convert between two types of items.',
    question:
      'Shiny Cards Trade\nIn a game, 5 rare shiny cards are worth the same as 20 common cards (so 1 shiny card = 4 common cards). If Sarah has 100 common cards, how many shiny cards can she trade them for?',
    visual: 'ratio:1:4|Shiny Card|Common Cards',
    options: [
      { label: 'A', text: '400 shiny cards' },
      { label: 'B', text: '20 shiny cards' },
      { label: 'C', text: '25 shiny cards' },
      { label: 'D', text: '15 shiny cards' },
    ],
    answer: 'C',
    explanation:
      "We're told that 1 shiny card = 4 common cards. This means every group of 4 common cards can be traded for 1 shiny card. Sarah has 100 common cards, so we need to find how many groups of 4 fit into 100. We do this by dividing: 100 / 4 = 25. So Sarah can trade her 100 common cards for 25 shiny cards.",
    analogy:
      "Think of a video game where 1 gold coin is worth the same as 4 silver coins. If you have 100 silver coins and want to trade them in for gold coins, you'd group your silver coins into bundles of 4. Each bundle becomes 1 gold coin, so 100 silver coins make 100 / 4 = 25 gold coins.",
    trick:
      "💡 Math Trick: When converting from a SMALLER-value item to a LARGER-value item using a ratio (like 1:4), DIVIDE by the bigger number. When converting the other way (large to small), MULTIPLY instead.",
    hints: [
      'Hint 1: Since each shiny card is worth 4 common cards, think about how many "groups of 4" fit inside Sarah\'s pile of 100 common cards.',
      'Hint 2: Divide the number of common cards (100) by the number of common cards each shiny card is worth (4) to find the number of shiny cards.',
    ],
    wrongExplanations: {
      A: 'This comes from MULTIPLYING 100 x 4 instead of dividing. Multiplying would tell you how many common cards 100 shiny cards would be worth — the opposite of what we need.',
      B: 'This is the original number of common cards (20) from the ratio statement in the problem, not the answer to the actual question about Sarah\'s 100 cards.',
      D: 'This number doesn\'t come from the correct ratio. Since 1 shiny card = 4 common cards, you need to divide 100 by 4 (getting 25), not by some other number.',
    },
    challenge: {
      question:
        'In a trading card game, 1 "Mega Card" is worth the same as 5 "Mini Cards." If Jordan has 60 Mini Cards, how many Mega Cards can he trade them for?',
      visual: 'ratio:1:5|Mega Card|Mini Cards',
      options: [
        { label: 'A', text: '5 Mega Cards' },
        { label: 'B', text: '300 Mega Cards' },
        { label: 'C', text: '15 Mega Cards' },
        { label: 'D', text: '12 Mega Cards' },
      ],
      answer: 'D',
      explanation:
        'Since 1 Mega Card = 5 Mini Cards, divide Jordan\'s Mini Cards by 5 to find how many Mega Cards he can get: 60 / 5 = 12 Mega Cards.',
    },
  },
  {
    id: 20,
    topic: 'Measurement & Time',
    difficulty: 'Medium',
    objective: 'Count the number of days in an inclusive date range and multiply by a daily rate.',
    question:
      'Winter Break Reading Prize\nA library gives out 8 stickers for every day a student reads during the "Winter Break Reading Sprint," which runs from December 18th to December 31st (inclusive of both dates). If Leo reads every day during this period, how many stickers does he earn in total?',
    options: [
      { label: 'A', text: '104 stickers' },
      { label: 'B', text: '112 stickers' },
      { label: 'C', text: '96 stickers' },
      { label: 'D', text: '120 stickers' },
    ],
    answer: 'B',
    explanation:
      'First, we need to count how many days are in the period from December 18th to December 31st, INCLUDING both the start and end days. To count days inclusively, subtract the start date from the end date, then add 1: 31 - 18 + 1 = 14 days. (The "+1" makes sure we count both December 18th AND December 31st.) Now, since Leo earns 8 stickers per day, multiply: 14 x 8 = 112 stickers.',
    analogy:
      "Imagine you're marking off days on a calendar with stickers, starting on the 18th and ending on the 31st — both days get a sticker too! If you just subtract 31 - 18 = 13, you'd forget to count one of the end days. Adding 1 (making it 14 days) makes sure both the first AND last day get included, just like counting both ends of a fence when counting fence posts.",
    trick:
      "💡 Math Trick: To count days 'inclusively' (counting BOTH the start and end date), use the formula: (end date - start date) + 1. Forgetting the '+1' is a super common mistake!",
    hints: [
      'Hint 1: Be careful about how many days are actually "inside" this date range — make sure you count BOTH December 18th and December 31st as reading days.',
      'Hint 2: Use the formula (end - start) + 1 to count the days inclusively, then multiply that number of days by 8 stickers per day.',
    ],
    wrongExplanations: {
      A: 'This comes from using only 13 days (31 - 18 = 13, forgetting the "+1") and multiplying: 13 x 8 = 104. This misses counting one of the two end dates.',
      C: 'This comes from using 12 days, perhaps by subtracting incorrectly or forgetting to count both end dates properly: 12 x 8 = 96.',
      D: 'This comes from using 15 days (one too many) instead of the correct 14 days: 15 x 8 = 120. Double-check the day count using (end - start) + 1.',
    },
    challenge: {
      question:
        'A summer reading challenge runs from July 5th to July 19th (inclusive of both dates), and gives 6 stickers per day. How many stickers can a student earn if they read every day?',
      options: [
        { label: 'A', text: '84 stickers' },
        { label: 'B', text: '90 stickers' },
        { label: 'C', text: '78 stickers' },
        { label: 'D', text: '96 stickers' },
      ],
      answer: 'B',
      explanation:
        'Counting inclusively: 19 - 5 + 1 = 15 days. Multiplying by 6 stickers per day: 15 x 6 = 90 stickers.',
    },
  },
  {
    id: 21,
    topic: 'Measurement & Time',
    difficulty: 'Easy',
    objective: 'Convert between hours and minutes using multiplication and division.',
    question:
      'Minutes in 5 Hours Fraction\nWhat is the value of the following fraction?\n(Number of minutes in 5 hours) / (Number of hours in 5 hours)',
    options: [
      { label: 'A', text: '5' },
      { label: 'B', text: '60' },
      { label: 'C', text: '300' },
      { label: 'D', text: '12' },
    ],
    answer: 'B',
    explanation:
      "Let's work out the top and bottom of the fraction separately. The TOP asks for the number of minutes in 5 hours: since each hour has 60 minutes, 5 hours = 5 x 60 = 300 minutes. The BOTTOM asks for the number of hours in 5 hours — well, that's simply 5! So our fraction is 300 / 5. Dividing, 300 / 5 = 60. Notice that this is exactly the number of minutes in ONE hour — which makes sense, because dividing the minutes in 5 hours by 5 just gives you back the minutes in 1 hour!",
    analogy:
      "Imagine you have 5 identical bags, and each bag contains 60 marbles, so you have 300 marbles total across 5 bags. If someone asks 'how many marbles are in EACH bag, on average?', you'd divide 300 by 5 to get 60 — which is just the number of marbles in one bag to begin with!",
    trick:
      "💡 Math Trick: When a problem gives you '(total amount in N groups) / (N)', the answer is always just the amount in ONE group! Look for ways to simplify before doing big calculations.",
    hints: [
      'Hint 1: Work out the top of the fraction and the bottom of the fraction separately first — what is each one equal to?',
      'Hint 2: The top is 5 hours converted into minutes (5 x 60), and the bottom is just the number 5. Now divide the top by the bottom.',
    ],
    wrongExplanations: {
      A: 'This is the BOTTOM of the fraction by itself (the number of hours in 5 hours, which is 5) — but the question asks for the result of dividing the top by the bottom, not just the bottom alone.',
      C: 'This is the TOP of the fraction by itself (the number of minutes in 5 hours, 5 x 60 = 300) — but you still need to divide this by the bottom of the fraction (5) to get the final answer.',
      D: 'This number doesn\'t match either part of the fraction or their quotient. It might come from confusing this problem with a different conversion, like months in a year.',
    },
    challenge: {
      question:
        'What is the value of the following fraction?\n(Number of seconds in 3 minutes) / (Number of minutes in 3 minutes)',
      options: [
        { label: 'A', text: '3' },
        { label: 'B', text: '60' },
        { label: 'C', text: '180' },
        { label: 'D', text: '20' },
      ],
      answer: 'B',
      explanation:
        'The top is the number of seconds in 3 minutes: 3 x 60 = 180 seconds. The bottom is the number of minutes in 3 minutes, which is just 3. Dividing: 180 / 3 = 60 — the number of seconds in one minute.',
    },
  },
  {
    id: 22,
    topic: 'Measurement & Time',
    difficulty: 'Medium',
    objective: 'Use remainders when dividing by 7 to find a day of the week in the future.',
    question: 'Day of the Week\nIf today is Tuesday, what day of the week will it be 45 days from now?',
    options: [
      { label: 'A', text: 'Thursday' },
      { label: 'B', text: 'Friday' },
      { label: 'C', text: 'Saturday' },
      { label: 'D', text: 'Wednesday' },
    ],
    answer: 'B',
    explanation:
      "Since the days of the week repeat in a cycle of 7, we want to find out how many FULL weeks are in 45 days, and how many EXTRA days are left over. Dividing: 45 / 7 = 6 remainder 3 (because 6 x 7 = 42, and 45 - 42 = 3). The 6 full weeks bring us right back to a Tuesday (since every 7 days is the same day of the week again). Now we just need to count forward 3 MORE days from Tuesday: Wednesday (+1), Thursday (+2), Friday (+3). So 45 days from Tuesday is a Friday.",
    analogy:
      "Think of the days of the week like a 7-space board game spinner that just keeps going around and around — Sunday, Monday, Tuesday... all the way to Saturday, then back to Sunday again. If you spin all the way around the board exactly 6 times, you land back where you started (Tuesday). Then you just take 3 more small steps forward to find your final landing spot.",
    trick:
      "💡 Math Trick: For 'what day will it be in N days' problems, divide N by 7 and only care about the REMAINDER. Then count forward that many days from today — the full weeks don't change anything!",
    hints: [
      'Hint 1: The days of the week repeat every 7 days, so think about how many COMPLETE weeks fit into 45 days, and how many days are left over after that.',
      'Hint 2: Divide 45 by 7 to find the remainder (the leftover days). Then count forward that many days from Tuesday.',
    ],
    wrongExplanations: {
      A: 'This is only 2 days after Tuesday, but the remainder when dividing 45 by 7 is 3, not 2 — so you need to count forward 3 days, not 2.',
      C: 'This is 4 days after Tuesday. This might come from miscounting the remainder as 4 instead of 3, or from an off-by-one error while counting forward.',
      D: 'This is just 1 day after Tuesday. This could come from thinking the remainder is 1, perhaps by miscalculating 45 / 7 or its remainder.',
    },
    challenge: {
      question: 'If today is Sunday, what day of the week will it be 23 days from now?',
      options: [
        { label: 'A', text: 'Tuesday' },
        { label: 'B', text: 'Monday' },
        { label: 'C', text: 'Wednesday' },
        { label: 'D', text: 'Thursday' },
      ],
      answer: 'A',
      explanation:
        'Dividing 23 by 7 gives 3 remainder 2 (since 3 x 7 = 21, and 23 - 21 = 2). The 3 full weeks bring us back to Sunday, and then counting forward 2 more days: Monday (+1), Tuesday (+2). So 23 days from Sunday is a Tuesday.',
    },
  },
  {
    id: 23,
    topic: 'Algebra',
    difficulty: 'Medium',
    objective: 'Solve a multi-step equation by computing both sides and finding the missing divisor.',
    question: 'Missing Number Equation\nFind the missing number (?) that makes this equation true:\n8 x 2 x 5 = (16 x 20 x 25) / ?',
    options: [
      { label: 'A', text: '80' },
      { label: 'B', text: '100' },
      { label: 'C', text: '200' },
      { label: 'D', text: '160' },
    ],
    answer: 'B',
    explanation:
      "Let's calculate each side of the equation step by step. The LEFT side: 8 x 2 x 5 = 16 x 5 = 80. Now for the RIGHT side's numerator: 16 x 20 x 25 = 16 x 20 = 320, then 320 x 25 = 8,000. So our equation becomes 80 = 8,000 / ?. To find '?', we can rearrange: ? = 8,000 / 80. Dividing, 8,000 / 80 = 100. So the missing number is 100.",
    analogy:
      "Think of this like a balancing scale. One side shows '80' (the result of 8 x 2 x 5), and the other side shows '8,000 divided by something.' For the scale to balance, that 'something' must make 8,000 shrink down to exactly 80. To find that number, you ask: '8,000 divided by WHAT equals 80?' — and the answer is found by dividing 8,000 by 80.",
    trick:
      "💡 Math Trick: When the unknown is a DIVISOR (the number you're dividing BY), rearrange the equation so the unknown is alone: if A = B / ?, then ? = B / A. Just calculate both sides first, then divide!",
    hints: [
      'Hint 1: Calculate the value of the left side of the equation first (8 x 2 x 5) — this tells you what the right side must equal too.',
      'Hint 2: Calculate the numerator on the right side (16 x 20 x 25), then figure out what number you\'d need to divide it by to get the same result as the left side.',
    ],
    wrongExplanations: {
      A: 'This is the value of the LEFT side of the equation (8 x 2 x 5 = 80), but it is not the missing number "?" — the missing number is what you divide 8,000 by to GET 80.',
      C: 'This would be the answer if the left side equaled 40 instead of 80 (8,000 / 200 = 40), but 8 x 2 x 5 actually equals 80, not 40.',
      D: 'This would be the answer if the left side equaled 50 instead of 80 (8,000 / 160 = 50). Double-check: 8 x 2 x 5 = 80, not 50.',
    },
    challenge: {
      question: 'Find the missing number (?) that makes this equation true:\n6 x 3 x 2 = (12 x 30 x 20) / ?',
      options: [
        { label: 'A', text: '36' },
        { label: 'B', text: '180' },
        { label: 'C', text: '200' },
        { label: 'D', text: '120' },
      ],
      answer: 'C',
      explanation:
        'The left side: 6 x 3 x 2 = 36. The numerator on the right side: 12 x 30 x 20 = 7,200. So 36 = 7,200 / ?, which means ? = 7,200 / 36 = 200.',
    },
  },
  {
    id: 24,
    topic: 'Measurement & Time',
    difficulty: 'Easy',
    objective: 'Understand the constant ratio between seconds and minutes.',
    question:
      'Seconds vs. Minutes in a Week\nHow many times larger is the number of seconds in a full week compared to the number of minutes in a full week?',
    options: [
      { label: 'A', text: '7' },
      { label: 'B', text: '24' },
      { label: 'C', text: '60' },
      { label: 'D', text: '3,600' },
    ],
    answer: 'C',
    explanation:
      "This question might LOOK like it needs a huge calculation involving days and weeks — but it doesn't! Every single minute, no matter how many minutes there are, contains exactly 60 seconds. So if you have a certain number of minutes, the number of seconds is always exactly 60 TIMES that number. This relationship (1 minute = 60 seconds) doesn't change whether we're talking about a week, a day, or even just one minute — it's always a factor of 60.",
    analogy:
      "Imagine every minute is a small bag, and inside each bag are exactly 60 marbles (seconds). It doesn't matter how many bags (minutes) you have — whether it's 10 bags or 10,080 bags (the number of minutes in a week) — each bag always has 60 marbles inside. So the total marbles will always be exactly 60 times the number of bags.",
    trick:
      "💡 Math Trick: Watch out for word problems that seem to need extra information (like 'in a week') but actually just rely on a simple, constant conversion factor — like 60 seconds per minute, no matter the bigger context!",
    hints: [
      "Hint 1: You don't actually need to calculate the total number of seconds OR minutes in a week — think about the relationship between seconds and minutes in general.",
      'Hint 2: How many seconds are in ONE minute? That conversion factor stays exactly the same no matter how many minutes you have.',
    ],
    wrongExplanations: {
      A: 'This is the number of days in a week, but the question is asking about the relationship between seconds and minutes, which has nothing to do with the number of days.',
      B: 'This is the number of hours in a day — a different conversion factor entirely. The question asks about seconds compared to minutes, and that conversion is always 60, not 24.',
      D: 'This is the number of seconds in an HOUR (60 x 60 = 3,600), but the question compares seconds to MINUTES, and there are 60 seconds in a minute, not 3,600.',
    },
    challenge: {
      question: 'How many times larger is the number of minutes in a full year compared to the number of hours in a full year?',
      options: [
        { label: 'A', text: '12' },
        { label: 'B', text: '24' },
        { label: 'C', text: '60' },
        { label: 'D', text: '365' },
      ],
      answer: 'C',
      explanation:
        'Every hour, no matter how many hours there are, contains exactly 60 minutes. So the number of minutes in a year is always exactly 60 times the number of hours in a year — the conversion factor of 60 stays constant.',
    },
  },
  {
    id: 25,
    topic: 'Geometry',
    difficulty: 'Medium',
    objective: 'Order 2D shapes by their number of vertices (corners).',
    question:
      'Shapes by Vertices\nWhich of the following lists shapes in order from the MOST number of vertices (corners) to the LEAST number of vertices?',
    visual: 'shapes:Octagon,Pentagon,Quadrilateral',
    options: [
      { label: 'A', text: 'Octagon, Pentagon, Quadrilateral' },
      { label: 'B', text: 'Triangle, Rectangle, Heptagon' },
      { label: 'C', text: 'Hexagon, Octagon, Pentagon' },
      { label: 'D', text: 'Quadrilateral, Pentagon, Triangle' },
    ],
    answer: 'A',
    explanation:
      'Let\'s count the vertices (corners) of each shape: an Octagon has 8 vertices, a Pentagon has 5 vertices, and a Quadrilateral has 4 vertices. Now let\'s check the order in option A: Octagon (8), Pentagon (5), Quadrilateral (4). Going from 8 to 5 to 4, the numbers are getting SMALLER each time — that\'s exactly "most to least," so option A is in the correct order!',
    analogy:
      "Think of vertices like the number of points on different stars or the corners of different picture frames. Lining shapes up from 'most corners' to 'least corners' is like lining up your friends from tallest to shortest — you need to check that each one is shorter (or has fewer corners) than the one before it, all the way down the line.",
    trick:
      "💡 Math Trick: Memorize these vertex/side counts: Triangle=3, Quadrilateral/Square/Rectangle=4, Pentagon=5, Hexagon=6, Heptagon=7, Octagon=8. Then just check if the numbers go DOWN the whole list for 'most to least.'",
    hints: [
      'Hint 1: Recall (or figure out) how many vertices each named shape has — the shape names often hint at the number (like "Pentagon" relating to "penta" = 5).',
      'Hint 2: For each answer choice, write down the vertex count of each shape in order, and check whether the numbers consistently DECREASE from left to right.',
    ],
    wrongExplanations: {
      B: 'A Triangle has 3 vertices, a Rectangle has 4, and a Heptagon has 7. The order 3, 4, 7 is going from LEAST to MOST (increasing), not most to least.',
      C: 'A Hexagon has 6 vertices, an Octagon has 8, and a Pentagon has 5. The order 6, 8, 5 goes UP then DOWN — it\'s not consistently decreasing, so this is not in order from most to least.',
      D: 'A Quadrilateral has 4 vertices, a Pentagon has 5, and a Triangle has 3. The order 4, 5, 3 goes UP then DOWN — it does not consistently decrease, so this is not correctly ordered from most to least.',
    },
    challenge: {
      question:
        'Which of the following lists shapes in order from the LEAST number of vertices to the MOST?',
      options: [
        { label: 'A', text: 'Hexagon, Pentagon, Triangle' },
        { label: 'B', text: 'Triangle, Pentagon, Hexagon' },
        { label: 'C', text: 'Octagon, Hexagon, Quadrilateral' },
        { label: 'D', text: 'Pentagon, Triangle, Octagon' },
      ],
      answer: 'B',
      explanation:
        'A Triangle has 3 vertices, a Pentagon has 5, and a Hexagon has 6. The order 3, 5, 6 increases from least to most, which is exactly what the question asks for.',
    },
  },
  {
    id: 26,
    topic: 'Place Value',
    difficulty: 'Easy',
    objective: 'Find a remainder when dividing a large number by 1,000.',
    question: 'Remainder When Dividing\nWhat is the remainder when 9,456,738 is divided by 1,000?',
    options: [
      { label: 'A', text: '38' },
      { label: 'B', text: '73' },
      { label: 'C', text: '738' },
      { label: 'D', text: '945' },
    ],
    answer: 'C',
    explanation:
      'When you divide any whole number by 1,000, the remainder is simply whatever number is formed by the LAST THREE DIGITS of the original number — because 1,000 fits evenly into every group of three digits from the right (the thousands, ten-thousands, etc., are all exactly divisible by 1,000). Looking at 9,456,738, the last three digits are "7", "3", and "8", which together form the number 738. So the remainder when dividing by 1,000 is 738.',
    analogy:
      "Imagine you're packing 9,456,738 cookies into boxes that hold exactly 1,000 cookies each. You can fill up a LOT of boxes completely, using up all the cookies except for the last little bit that doesn't fill a whole box. That leftover bit is always just the last 3 digits of the number — in this case, 738 cookies left over.",
    trick:
      "💡 Math Trick: To find the remainder when dividing by 1,000, just look at the last 3 digits of the number! For dividing by 100, look at the last 2 digits; for dividing by 10, look at the last 1 digit.",
    hints: [
      'Hint 1: Think about what 1,000 "fits into" perfectly — every group of three zeros at the end of a number divides evenly by 1,000.',
      'Hint 2: The remainder is hiding in plain sight — look at the last THREE digits of 9,456,738.',
    ],
    wrongExplanations: {
      A: 'This is just the last TWO digits of the number (38), but to find the remainder when dividing by 1,000, you need to look at the last THREE digits, not two.',
      B: 'This number (73) doesn\'t come from the correct digits at all — it looks like it might be formed from the 4th and 5th digits from the right, but the remainder should come from the very last three digits.',
      D: 'This is the FIRST three digits of the number (945), but the remainder when dividing by 1,000 comes from the LAST three digits, not the first three.',
    },
    challenge: {
      question: 'What is the remainder when 3,827,914 is divided by 100?',
      options: [
        { label: 'A', text: '14' },
        { label: 'B', text: '914' },
        { label: 'C', text: '38' },
        { label: 'D', text: '94' },
      ],
      answer: 'A',
      explanation:
        'When dividing by 100, the remainder is found by looking at just the last TWO digits of the number. The last two digits of 3,827,914 are "1" and "4", forming the number 14.',
    },
  },
  {
    id: 27,
    topic: 'Measurement & Time',
    difficulty: 'Medium',
    objective: 'Use a constant rate to find how long it takes to reach a target amount.',
    question:
      'Rainfall Rate\nIf a storm drops 45 mm of rain every 30 minutes, how many HOURS will it take for 270 mm of rain to fall?',
    options: [
      { label: 'A', text: '6 hours' },
      { label: 'B', text: '3 hours' },
      { label: 'C', text: '180 minutes' },
      { label: 'D', text: '4 hours' },
    ],
    answer: 'B',
    explanation:
      "First, let's figure out how many '30-minute chunks' it takes to reach 270 mm of rain. Since 45 mm falls every 30 minutes, divide the total rainfall by the rate: 270 / 45 = 6. So it takes 6 chunks of 30 minutes. Multiplying, 6 x 30 = 180 minutes total. But the question asks for the answer in HOURS, not minutes! Since 60 minutes = 1 hour, convert: 180 / 60 = 3 hours. So the correct answer is 3 hours.",
    analogy:
      "Imagine you're filling up a bathtub, and every half hour (30 minutes), the water level rises by 45 mm. To find out how long it takes to reach 270 mm, you figure out how many of those '30-minute pours' you need (6 of them), which adds up to 180 minutes of pouring. But if someone asks 'how many HOURS did that take?', you'd convert 180 minutes into hours by dividing by 60, getting 3 hours.",
    trick:
      "💡 Math Trick: Always check what UNIT the question is asking for at the end! It's easy to get the right NUMBER but put the wrong unit (like minutes instead of hours) — read the question twice to make sure your final answer matches what's being asked.",
    hints: [
      'Hint 1: First figure out how many 30-minute periods are needed to reach 270 mm of rain, using the given rate of 45 mm per 30 minutes.',
      'Hint 2: Once you find the total time in minutes, remember to convert it into HOURS, since that\'s the unit the question specifically asks for.',
    ],
    wrongExplanations: {
      A: 'This would be correct if the rate were 45 mm every 15 minutes instead of every 30 minutes, doubling the number of "chunks" needed. But with the given rate, it actually takes 6 thirty-minute chunks, which equals 3 hours, not 6.',
      C: 'This is the correct TOTAL TIME (180 minutes) — but the question specifically asks for the answer in HOURS, not minutes! 180 minutes equals 3 hours, so option B is the properly-labeled answer.',
      D: 'This would be correct if it took 240 minutes total (240/60=4), but the actual total time needed is 180 minutes (6 x 30), which converts to 3 hours, not 4.',
    },
    challenge: {
      question:
        'A water tank fills up by 25 liters every 15 minutes. How many HOURS will it take to fill the tank with 200 liters?',
      options: [
        { label: 'A', text: '2 hours' },
        { label: 'B', text: '3 hours' },
        { label: 'C', text: '120 minutes' },
        { label: 'D', text: '8 hours' },
      ],
      answer: 'A',
      explanation:
        '200 / 25 = 8 chunks of 15 minutes. 8 x 15 = 120 minutes total. Converting to hours: 120 / 60 = 2 hours.',
    },
  },
  {
    id: 28,
    topic: 'Algebra',
    difficulty: 'Medium',
    objective: 'Solve a multi-step equation by working through division and multiplication in the correct order.',
    question:
      'Missing Number in Equation\nFind the missing number (?) that makes the following equation true:\n(180 / 2) / 3 = 5 x ?',
    options: [
      { label: 'A', text: '15' },
      { label: 'B', text: '30' },
      { label: 'C', text: '6' },
      { label: 'D', text: '9' },
    ],
    answer: 'C',
    explanation:
      "Let's work through the LEFT side of the equation step by step, following the order of operations from left to right. First, 180 / 2 = 90. Then, 90 / 3 = 30. So the left side simplifies to 30. Now our equation is 30 = 5 x ?. To find '?', we need to figure out what number, when multiplied by 5, gives 30. We can find this by dividing: ? = 30 / 5 = 6.",
    analogy:
      "Think of this like sharing a big bag of 180 candies. First you split it among 2 friends (90 each), then each of those friends splits their share among 3 more people (30 each). Now, if you want to know how that final amount of 30 relates to a NEW group of 5 people sharing equally, you'd ask: '5 times WHAT equals 30?' — and dividing 30 by 5 gives you 6.",
    trick:
      "💡 Math Trick: Work through equations step-by-step, left to right, simplifying one operation at a time. Once one side is a single number, turn the equation into a simple 'multiply to get' or 'divide to get' question for the missing piece.",
    hints: [
      'Hint 1: Simplify the left side of the equation one step at a time, following the order written: divide 180 by 2 first, then divide that result by 3.',
      'Hint 2: Once you have a single number on the left side, set up the question "5 times WHAT equals this number?" and solve by dividing.',
    ],
    wrongExplanations: {
      A: 'This would be the answer if the left side simplified to 75 (since 5 x 15 = 75), but (180/2)/3 actually equals 30, not 75.',
      B: 'This is the value of the LEFT side of the equation after simplifying (180/2)/3 = 30, but it is not the missing number "?" itself — you still need to divide 30 by 5 to find "?".',
      D: 'This would be the answer if the left side simplified to 45 (since 5 x 9 = 45), but (180/2)/3 actually equals 30, not 45. Double-check each division step.',
    },
    challenge: {
      question: 'Find the missing number (?) that makes the following equation true:\n(240 / 4) / 2 = 6 x ?',
      options: [
        { label: 'A', text: '5' },
        { label: 'B', text: '30' },
        { label: 'C', text: '10' },
        { label: 'D', text: '6' },
      ],
      answer: 'A',
      explanation:
        '240 / 4 = 60. Then 60 / 2 = 30. So the equation becomes 30 = 6 x ?. Dividing, ? = 30 / 6 = 5.',
    },
  },
  {
    id: 29,
    topic: 'Number Patterns',
    difficulty: 'Medium',
    objective: "Find the rule in a sequence where the differences between terms form their own pattern.",
    question: 'Missing Number in Sequence\nWhat is the missing number in the following sequence?\n3, 4, 7, 12, ___, 28',
    visual: 'pattern:3,4,7,12,?,28',
    options: [
      { label: 'A', text: '17' },
      { label: 'B', text: '19' },
      { label: 'C', text: '21' },
      { label: 'D', text: '15' },
    ],
    answer: 'B',
    explanation:
      "Let's look at the gaps between consecutive numbers: from 3 to 4 is +1, from 4 to 7 is +3, from 7 to 12 is +5. Do you notice a pattern in these gaps? They're 1, 3, 5 — the odd numbers, each one 2 more than the last! Following this pattern, the next gap should be +7. So the missing number is 12 + 7 = 19. We can double-check: the gap after that should be +9, and indeed 19 + 9 = 28, which matches the last number given!",
    analogy:
      "Imagine a frog hopping along a number line, but each hop is a little LONGER than the last one — first a 1-cm hop, then a 3-cm hop, then a 5-cm hop. Each hop is exactly 2 cm longer than the previous one. To find where the frog lands next, you figure out the next hop length (7 cm) and add it to the frog's current position.",
    trick:
      "💡 Math Trick: When the gaps between numbers in a sequence are themselves changing, write out the gaps as their own list. If THAT list follows a simple pattern (like the odd numbers, or 'add 2 each time'), use it to find the missing gap!",
    hints: [
      'Hint 1: Find the differences (gaps) between each pair of consecutive numbers in the sequence — do those gaps follow their own pattern?',
      'Hint 2: The gaps are 1, 3, 5, ... — notice these are the odd numbers, increasing by 2 each time. What should the next gap be, and what do you get when you add it to 12?',
    ],
    wrongExplanations: {
      A: 'This would be correct if the next gap were +5 again (12 + 5 = 17), but the gaps are increasing by 2 each time (1, 3, 5, 7...), so the next gap should be +7, not +5.',
      C: 'This would be correct if the next gap were +9 (12 + 9 = 21), but +9 is actually the gap AFTER the missing number (between the missing number and 28), not the gap leading TO the missing number.',
      D: 'This would be correct if the next gap were only +3 (12 + 3 = 15), but the gaps are growing — the next gap after +5 should be +7, following the pattern of odd numbers increasing by 2.',
    },
    challenge: {
      question: 'What is the missing number in the following sequence?\n1, 2, 4, 7, 11, ___',
      visual: 'pattern:1,2,4,7,11,?',
      options: [
        { label: 'A', text: '14' },
        { label: 'B', text: '15' },
        { label: 'C', text: '16' },
        { label: 'D', text: '18' },
      ],
      answer: 'C',
      explanation:
        'The gaps between the numbers are +1, +2, +3, +4 — each gap is exactly 1 more than the last. Following this pattern, the next gap should be +5. Adding this to 11: 11 + 5 = 16.',
    },
  },
  {
    id: 30,
    topic: 'Measurement & Time',
    difficulty: 'Easy',
    objective: 'Convert meters to millimeters using place value (multiplying by 1,000).',
    question: 'Milli-meters in 0.85 Meters\nHow many millimeters are in 0.85 meters?',
    options: [
      { label: 'A', text: '85' },
      { label: 'B', text: '8.5' },
      { label: 'C', text: '850' },
      { label: 'D', text: '8,500' },
    ],
    answer: 'C',
    explanation:
      "To convert from meters to millimeters, we need to know that 1 meter = 1,000 millimeters. So to convert 0.85 meters into millimeters, we multiply by 1,000: 0.85 x 1,000 = 850. (A quick way to multiply by 1,000 is to move the decimal point THREE places to the right: 0.85 becomes 0.850, then 8.50, then 850.) So there are 850 millimeters in 0.85 meters.",
    analogy:
      "Think of a meter stick that's been broken into 1,000 tiny millimeter pieces. If you only have 0.85 (which is like having 85 out of 100 equal sections, or 850 out of 1,000 tiny millimeter pieces) of the whole stick, you have 850 of those tiny millimeter pieces.",
    trick:
      "💡 Math Trick: To multiply any number by 1,000, just move the decimal point THREE places to the right (adding zeros if needed). For multiplying by 10, move it 1 place; for 100, move it 2 places.",
    hints: [
      'Hint 1: Remember the conversion fact: 1 meter = 1,000 millimeters. How would you use this fact with the number 0.85?',
      'Hint 2: To convert meters to millimeters, multiply by 1,000 — try moving the decimal point three places to the right.',
    ],
    wrongExplanations: {
      A: 'This would be the number of CENTIMETERS in 0.85 meters (since 1 meter = 100 cm, and 0.85 x 100 = 85), not millimeters. Millimeters require multiplying by 1,000, not 100.',
      B: 'This is smaller than the original number, but converting to a SMALLER unit (millimeters are smaller than meters) should make the NUMBER bigger, not smaller.',
      D: 'This would be the answer if you multiplied by 10,000 instead of 1,000 (moving the decimal 4 places instead of 3). Remember, there are 1,000 millimeters in a meter.',
    },
    challenge: {
      question: 'How many millimeters are in 2.3 meters?',
      options: [
        { label: 'A', text: '230' },
        { label: 'B', text: '2,300' },
        { label: 'C', text: '23' },
        { label: 'D', text: '23,000' },
      ],
      answer: 'B',
      explanation:
        'Since 1 meter = 1,000 millimeters, multiply 2.3 by 1,000 by moving the decimal point three places to the right: 2.3 becomes 2,300.',
    },
  },
  {
    id: 31,
    topic: 'Geometry',
    difficulty: 'Medium',
    objective: 'Find the perimeter of a new shape formed by joining two identical rectangles together.',
    question:
      'Two Rectangles Side-by-Side\nA shape is made by joining two identical rectangles side-by-side along one of their 10 cm sides (so the two 10 cm sides touch and disappear into the middle of the new shape). Each rectangle is 10 cm long and 4 cm wide. What is the perimeter of the new combined shape?',
    options: [
      { label: 'A', text: '56 cm' },
      { label: 'B', text: '28 cm' },
      { label: 'C', text: '44 cm' },
      { label: 'D', text: '36 cm' },
    ],
    answer: 'D',
    explanation:
      "When the two rectangles are joined along their 10 cm sides, those two edges meet in the MIDDLE of the new shape and become INTERNAL — they're no longer part of the outside boundary, so we don't count them in the perimeter. The new combined shape is itself a bigger rectangle. Its length is still 10 cm (unchanged), but its width is now the two 4 cm widths placed side by side: 4 + 4 = 8 cm. So the new shape is a 10 cm by 8 cm rectangle. Using the perimeter formula: Perimeter = 2 x (length + width) = 2 x (10 + 8) = 2 x 18 = 36 cm.",
    analogy:
      "Imagine two identical chocolate bars, each 10 cm long and 4 cm wide, pushed together side-by-side so their 10 cm edges touch and stick together. The seam where they're glued together is now hidden INSIDE the new bigger bar — you can't see it from the outside anymore. The new bigger chocolate bar is 10 cm long but now 8 cm wide (4+4), so you measure its outline as a 10x8 rectangle.",
    trick:
      "💡 Math Trick: When two shapes are joined together, the edges where they TOUCH become hidden inside the new shape and should NOT be counted in the perimeter. Figure out the dimensions of the NEW combined shape first, then use the regular perimeter formula.",
    hints: [
      'Hint 1: Think about what the new combined shape actually looks like — what are its overall length and width after the two rectangles are pushed together?',
      'Hint 2: The 10 cm sides that touch become hidden inside the new shape. The new shape\'s length stays 10 cm, but its width becomes the sum of both 4 cm widths. Use the perimeter formula on this new rectangle.',
    ],
    wrongExplanations: {
      A: 'This is what you\'d get if you added up the perimeters of BOTH separate rectangles without removing the two sides that get hidden in the middle: 2 x (2 x (10+4)) = 2 x 28 = 56. But the joined sides are no longer part of the outside boundary.',
      B: 'This is the perimeter of just ONE of the original rectangles (2 x (10+4) = 28), not the combined shape made of two rectangles joined together.',
      C: 'This might come from only subtracting ONE of the two hidden 10 cm edges (56 - 10 = 46... close but not exact) or a similar partial adjustment — but BOTH hidden 10 cm edges (one from each rectangle) need to be removed from the total.',
    },
    challenge: {
      question:
        'Two identical square tiles, each with sides of 5 cm, are joined together along one full side (so that side becomes hidden inside the new shape). What is the perimeter of the new combined shape?',
      options: [
        { label: 'A', text: '40 cm' },
        { label: 'B', text: '30 cm' },
        { label: 'C', text: '20 cm' },
        { label: 'D', text: '25 cm' },
      ],
      answer: 'B',
      explanation:
        'Joining two 5x5 squares along one side creates a rectangle that is 10 cm long (two sides of 5 placed end-to-end) and 5 cm wide. Using the perimeter formula: 2 x (10 + 5) = 2 x 15 = 30 cm.',
    },
  },
  {
    id: 32,
    topic: 'Logic',
    difficulty: 'Hard',
    objective: 'Use the relationship between an average and a total to find a missing value.',
    question:
      'Average Test Score\nA student scored an average of 85 on four tests. After taking a fifth test, their average across all five tests rose to 87. What did the student score on the fifth test?',
    visual: 'bars:4-Test Total=340,5-Test Total=435',
    options: [
      { label: 'A', text: '95' },
      { label: 'B', text: '87' },
      { label: 'C', text: '90' },
      { label: 'D', text: '92' },
    ],
    answer: 'A',
    explanation:
      'To work with averages, remember: Average = Total / Number of items, so Total = Average x Number of items. After 4 tests, the total score was 85 x 4 = 340. After 5 tests, the new average is 87, so the new total is 87 x 5 = 435. The fifth test score is the DIFFERENCE between these two totals: 435 - 340 = 95.',
    analogy:
      "Imagine you've collected an AVERAGE of 85 stickers per album across 4 sticker albums. That means your TOTAL stickers across all 4 albums is 85 x 4 = 340. Now you get a 5th album, and suddenly your average jumps to 87 per album across all 5. Your new total must be 87 x 5 = 435 stickers. The NEW album must contain the difference: 435 - 340 = 95 stickers!",
    trick:
      "💡 Math Trick: Whenever you see 'average,' immediately think 'Total = Average x Count.' Find the total BEFORE and the total AFTER, then subtract to find what changed.",
    hints: [
      'Hint 1: Remember that Total = Average x Number of tests. Try finding the total score BEFORE the fifth test, and the total score AFTER the fifth test.',
      'Hint 2: Calculate 85 x 4 (the total after 4 tests) and 87 x 5 (the total after 5 tests). The fifth test score is the difference between these two totals.',
    ],
    wrongExplanations: {
      B: 'This is the NEW AVERAGE (87) after the fifth test, not the SCORE on the fifth test itself. The fifth test score had to be HIGHER than 87 to pull the average up from 85 to 87.',
      C: 'This is a guess that\'s higher than the new average but doesn\'t match the actual math. The correct fifth test score (95) must be high enough to raise the total from 340 to 435 — and 90 would only bring the total to 340+90=430, giving an average of 430/5=86, not 87.',
      D: 'If the fifth score were 92, the new total would be 340+92=432, giving an average of 432/5=86.4, which rounds oddly and doesn\'t match the required average of exactly 87.',
    },
    challenge: {
      question:
        'A student scored an average of 78 on three tests. After a fourth test, their average across all four tests rose to 81. What did the student score on the fourth test?',
      options: [
        { label: 'A', text: '81' },
        { label: 'B', text: '84' },
        { label: 'C', text: '90' },
        { label: 'D', text: '78' },
      ],
      answer: 'C',
      explanation:
        'Total after 3 tests = 78 x 3 = 234. Total after 4 tests = 81 x 4 = 324. The fourth test score = 324 - 234 = 90.',
    },
  },
  {
    id: 33,
    topic: 'Ratios',
    difficulty: 'Medium',
    objective: 'Use a ratio to find a missing dimension and then calculate area.',
    question:
      'Garden Ratio and Area\nThe ratio of the length to the width of a rectangular garden is 3:2. If the length is 15 meters, what is the area of the garden?',
    visual: 'ratio:3:2|Length|Width',
    options: [
      { label: 'A', text: '30 square meters' },
      { label: 'B', text: '150 square meters' },
      { label: 'C', text: '75 square meters' },
      { label: 'D', text: '100 square meters' },
    ],
    answer: 'B',
    explanation:
      'The ratio 3:2 means the length is made up of 3 "parts" and the width is made up of 2 "parts" of the same size. We\'re told the length (3 parts) equals 15 meters, so each "part" must be worth 15 / 3 = 5 meters. Now we can find the width: since the width is 2 parts, the width = 2 x 5 = 10 meters. Finally, the area of a rectangle is length x width: 15 x 10 = 150 square meters.',
    analogy:
      "Think of a ratio like a recipe written in 'scoops.' If the recipe says 'length to width is 3 scoops to 2 scoops,' and you find out that 3 scoops of length equals 15 meters, then each scoop must be 5 meters. The width, being 2 scoops, must be 2 x 5 = 10 meters. Once you know both side lengths, you can find the area like normal.",
    trick:
      "💡 Math Trick: For ratio problems, find the value of ONE 'part' first by dividing a known measurement by its number of parts. Then multiply that 'part value' by the number of parts for whatever you're trying to find!",
    hints: [
      'Hint 1: The ratio 3:2 means the length and width are made of equal-sized "parts" — figure out how big ONE part is using the given length.',
      'Hint 2: Once you know the value of one part (15 / 3), use it to find the width (2 parts), then multiply length x width to get the area.',
    ],
    wrongExplanations: {
      A: 'This number might come from multiplying the two ratio numbers together with something else, like 3 x 2 x 5 = 30, mixing up the ratio numbers (3 and 2) with the actual measurements instead of using them to find the width first.',
      C: 'This might come from using the WRONG width. If you mistakenly thought the width was 5 meters (one "part" instead of two), you\'d get 15 x 5 = 75, but the width is actually 2 parts (10 meters), not 1 part.',
      D: 'This is a round number that might come from guessing the width as 6.67 (an awkward division) or rounding errors — but the correct width, found using the ratio, is exactly 10 meters, giving an area of 150, not 100.',
    },
    challenge: {
      question:
        'The ratio of the length to the width of a rectangular pool is 5:3. If the width is 12 meters, what is the area of the pool?',
      options: [
        { label: 'A', text: '60 square meters' },
        { label: 'B', text: '180 square meters' },
        { label: 'C', text: '240 square meters' },
        { label: 'D', text: '36 square meters' },
      ],
      answer: 'C',
      explanation:
        'The width is 3 parts and equals 12 meters, so 1 part = 12 / 3 = 4 meters. The length is 5 parts = 5 x 4 = 20 meters. Area = length x width = 20 x 12 = 240 square meters.',
    },
  },
  {
    id: 34,
    topic: 'Logic',
    difficulty: 'Medium',
    objective: 'Arrange digits strategically into tens and ones places to create the largest possible sum.',
    question:
      'Largest Sum of Two 2-Digit Numbers\nUsing the digits 1, 3, 5, and 7 — each exactly once — to form two 2-digit numbers, what is the largest possible sum of those two numbers?',
    options: [
      { label: 'A', text: '124' },
      { label: 'B', text: '130' },
      { label: 'C', text: '108' },
      { label: 'D', text: '88' },
    ],
    answer: 'A',
    explanation:
      "To make the LARGEST possible sum, we want to put the BIGGEST digits in the place values that are worth the MOST — that's the tens places, since each digit in the tens place is worth 10 times more than if it were in the ones place. The two biggest digits are 7 and 5, so put one in each tens place: 7_ and 5_. The remaining digits, 3 and 1, go in the ones places: 73 and 51 (or 71 and 53 — either arrangement works). Adding them up: 73 + 51 = 124. (Or check the other way: 71 + 53 = 124 too!)",
    analogy:
      "Imagine you're stacking coins into 'tens' piles and 'ones' piles, and you want the biggest total value. You'd put your BIGGEST coins into the 'tens' piles (since each one there is worth 10x more) and save your smaller coins for the 'ones' piles. That's exactly the strategy here — big digits go in the tens spots!",
    trick:
      "💡 Math Trick: For 'largest sum' digit puzzles, always place the BIGGEST available digits in the TENS places (since they're worth 10x more there), and the smallest digits in the ones places.",
    hints: [
      'Hint 1: Think about WHERE to place each digit — the tens place makes a digit worth 10 times more than the ones place. Which digits should go where to make the total as big as possible?',
      'Hint 2: Put the two biggest digits (7 and 5) in the tens places of your two numbers, and the two smallest digits (3 and 1) in the ones places. Then add the two numbers together.',
    ],
    wrongExplanations: {
      B: "This number is higher than the actual maximum possible sum — it's not achievable using the digits 1, 3, 5, 7 each exactly once in two 2-digit numbers.",
      C: 'This number is not achievable with any arrangement of the digits 1, 3, 5, 7 — it might come from an addition mistake while trying different combinations. Remember to put the two BIGGEST digits (7 and 5) in the tens places.',
      D: 'This comes from an arrangement like 73 + 15 = 88, where the digits 7 and 1 are placed in the tens places. To get the LARGEST sum, the two BIGGEST digits (7 and 5) should go in the tens places instead.',
    },
    challenge: {
      question:
        'Using the digits 2, 4, 6, and 8 — each exactly once — to form two 2-digit numbers, what is the LARGEST possible sum?',
      options: [
        { label: 'A', text: '110' },
        { label: 'B', text: '146' },
        { label: 'C', text: '108' },
        { label: 'D', text: '140' },
      ],
      answer: 'B',
      explanation:
        'To get the largest sum, put the biggest digits (8 and 6) in the tens places, and the smaller digits (4 and 2) in the ones places: 84 + 62 = 146 (or 82 + 64 = 146, either way). The tens digits contribute 8x10 + 6x10 = 140, and the ones digits contribute 4 + 2 = 6, giving a total of 140 + 6 = 146.',
    },
  },
  {
    id: 35,
    topic: 'Algebra',
    difficulty: 'Medium',
    objective: 'Work backwards through operations (undoing subtraction then multiplication) to find an original number.',
    question:
      'Find the Original Number\nA number is multiplied by 4, then 12 is subtracted from the result, giving a final answer of 20. What was the original number?',
    options: [
      { label: 'A', text: '2' },
      { label: 'B', text: '8' },
      { label: 'C', text: '32' },
      { label: 'D', text: '5' },
    ],
    answer: 'B',
    explanation:
      "To find the original number, we need to UNDO each step in REVERSE order. The LAST thing that happened was 'subtract 12,' so to undo that, we ADD 12 back: 20 + 12 = 32. The FIRST thing that happened was 'multiply by 4,' so to undo that, we DIVIDE by 4: 32 / 4 = 8. So the original number was 8. Let's check by going forward: 8 x 4 = 32, then 32 - 12 = 20. ✓",
    analogy:
      "Think of this like retracing your steps to find your way back home. If you walked forward 4 blocks and then walked back 12 steps to end up at a certain spot, to figure out where you STARTED, you'd first walk forward 12 steps (undoing the last move) and then walk back the 4-block distance you originally covered (undoing the first move) — but in REVERSE order!",
    trick:
      "💡 Math Trick: To 'work backwards' through a sequence of operations, reverse BOTH the order AND the operation: do the OPPOSITE of the LAST step first (addition undoes subtraction), then the OPPOSITE of the FIRST step (division undoes multiplication).",
    hints: [
      'Hint 1: Try working through the problem in REVERSE — start from the final answer (20) and undo each step, starting with the LAST thing that was done.',
      'Hint 2: Since 12 was subtracted last, ADD 12 back to 20 first. Then, since the number was multiplied by 4 first, DIVIDE your new result by 4.',
    ],
    wrongExplanations: {
      A: 'This would be the answer if you divided 20 by 4 first (without adding back the 12) and then made another error — but you must UNDO the subtraction (add 12) BEFORE undoing the multiplication (divide by 4), in the correct reverse order.',
      C: 'This is the result of 20 + 12 = 32 — which is an important STEP in solving the problem, but it is not the FINAL answer. You still need to divide this by 4 to find the original number.',
      D: 'This might come from dividing 20 by 4 first (getting 5) and then subtracting in the wrong order, but the correct method requires UNDOING the subtraction (+12) BEFORE undoing the multiplication (÷4).',
    },
    challenge: {
      question:
        'A number is multiplied by 3, then 7 is added to the result, giving a final answer of 28. What was the original number?',
      options: [
        { label: 'A', text: '7' },
        { label: 'B', text: '21' },
        { label: 'C', text: '11' },
        { label: 'D', text: '35' },
      ],
      answer: 'A',
      explanation:
        'Working backwards: undo the addition first by subtracting 7 from 28: 28 - 7 = 21. Then undo the multiplication by dividing by 3: 21 / 3 = 7. Check: 7 x 3 = 21, then 21 + 7 = 28. ✓',
    },
  },
  {
    id: 36,
    topic: 'Measurement & Time',
    difficulty: 'Easy',
    objective: 'Convert a fraction of an hour into seconds.',
    question: 'Three-Quarters of an Hour in Seconds\nWhat is 3/4 of an hour expressed in seconds?',
    visual: 'fraction:3/4',
    options: [
      { label: 'A', text: '45 seconds' },
      { label: 'B', text: '2,700 seconds' },
      { label: 'C', text: '1,800 seconds' },
      { label: 'D', text: '3,600 seconds' },
    ],
    answer: 'B',
    explanation:
      "Let's break this into two steps. STEP 1: Find 3/4 of an hour in MINUTES. Since 1 hour = 60 minutes, we calculate 3/4 x 60 = 45 minutes. (You can think of this as 60 / 4 = 15, then 15 x 3 = 45.) STEP 2: Convert those 45 minutes into SECONDS. Since 1 minute = 60 seconds, we calculate 45 x 60 = 2,700 seconds.",
    analogy:
      "Imagine an hourglass that takes exactly 1 hour to empty. If you stop it after 3/4 of the sand has fallen through, that's the same as stopping it after 45 minutes (since 3/4 of 60 minutes is 45). And if you wanted to know how many individual SECOND-sized grains of sand fell, you'd multiply those 45 minutes by 60 seconds each, getting 2,700.",
    trick:
      "💡 Math Trick: For 'fraction of an hour in seconds' problems, convert in TWO small steps: first find the fraction of 60 (to get minutes), then multiply that result by 60 again (to get seconds). Two easy multiplications beat one big scary one!",
    hints: [
      'Hint 1: Try breaking this into two smaller steps — first figure out how many MINUTES are in 3/4 of an hour, then convert that into seconds.',
      'Hint 2: 3/4 of 60 minutes gives you the minutes. Then multiply that number of minutes by 60 to convert to seconds.',
    ],
    wrongExplanations: {
      A: "This is 3/4 of an hour expressed in MINUTES (45 minutes), not SECONDS. The question asks for the answer in seconds, so you still need to multiply 45 by 60.",
      C: "This would be the number of seconds in HALF an hour (30 minutes x 60 = 1,800), not three-quarters of an hour. Double-check: 3/4 of 60 minutes is 45 minutes, not 30.",
      D: 'This is the number of seconds in a FULL hour (60 x 60 = 3,600), not 3/4 of an hour. Since 3/4 is less than the whole hour, the answer should be less than 3,600.',
    },
    challenge: {
      question: 'What is 1/2 of an hour expressed in seconds?',
      visual: 'fraction:1/2',
      options: [
        { label: 'A', text: '30 seconds' },
        { label: 'B', text: '1,800 seconds' },
        { label: 'C', text: '3,600 seconds' },
        { label: 'D', text: '900 seconds' },
      ],
      answer: 'B',
      explanation:
        '1/2 of an hour = 30 minutes. Converting to seconds: 30 x 60 = 1,800 seconds.',
    },
  },
  {
    id: 37,
    topic: 'Geometry',
    difficulty: 'Medium',
    objective: "Use the area of a square to find the side length, then use it to find a related rectangle's perimeter.",
    question:
      "Square Area and Rectangle Perimeter\nA square has an area of 144 square cm. A rectangle has the same width as the square's side length, but the rectangle is twice as long. What is the perimeter of the rectangle?",
    visual: 'shapes:Square,Rectangle',
    options: [
      { label: 'A', text: '48 cm' },
      { label: 'B', text: '72 cm' },
      { label: 'C', text: '60 cm' },
      { label: 'D', text: '36 cm' },
    ],
    answer: 'B',
    explanation:
      "First, we need to find the side length of the square. Since the area of a square equals side x side, we need a number that multiplies by itself to give 144. That number is 12, because 12 x 12 = 144 (this is the square root of 144). So the square's side length is 12 cm. The rectangle has the SAME width as the square's side, so the rectangle's width = 12 cm. The rectangle is TWICE AS LONG as the square's side, so the rectangle's length = 2 x 12 = 24 cm. Now use the perimeter formula: Perimeter = 2 x (length + width) = 2 x (24 + 12) = 2 x 36 = 72 cm.",
    analogy:
      "Imagine a square sticker with an area of 144 square cm — to find its side length, you ask 'what number times itself equals 144?' (the answer is 12). Now imagine a rectangular sticker that's as WIDE as the square sticker (12 cm) but TWICE as LONG (24 cm). To find the rectangle's perimeter, you go around all 4 sides: 24+12+24+12 = 72 cm.",
    trick:
      "💡 Math Trick: When you're given the AREA of a square and need the side length, ask yourself 'what number times itself gives this area?' — that's called finding the square root. Memorize some perfect squares: 100=10x10, 121=11x11, 144=12x12, 169=13x13.",
    hints: [
      "Hint 1: Start by finding the square's side length — what number multiplied by itself equals 144?",
      "Hint 2: Once you know the square's side length, use it as the rectangle's width, double it to get the rectangle's length, and then apply the perimeter formula: 2 x (length + width).",
    ],
    wrongExplanations: {
      A: "This would be the perimeter if the rectangle's length and width were BOTH 12 cm (making it the original square again): 2 x (12+12) = 48. But the rectangle is supposed to be TWICE as long as the square's side, not the same.",
      C: "This number doesn't match the correct dimensions of 24 cm by 12 cm. It might come from a square root error (perhaps thinking 144's root is something other than 12) or an arithmetic slip in the perimeter formula.",
      D: "This is 3 x 12 = 36, which might come from confusing the perimeter formula or only adding three sides (length+width+length=24+12+... no, 24+12=36) and forgetting to double it.",
    },
    challenge: {
      question:
        "A square has an area of 81 square cm. A rectangle has the same width as the square's side length, but the rectangle is three times as long. What is the perimeter of the rectangle?",
      options: [
        { label: 'A', text: '36 cm' },
        { label: 'B', text: '54 cm' },
        { label: 'C', text: '72 cm' },
        { label: 'D', text: '27 cm' },
      ],
      answer: 'C',
      explanation:
        'The square\'s side length is the square root of 81, which is 9 cm (since 9 x 9 = 81). The rectangle\'s width = 9 cm, and its length = 3 x 9 = 27 cm. Perimeter = 2 x (27 + 9) = 2 x 36 = 72 cm.',
    },
  },
  {
    id: 38,
    topic: 'Ratios',
    difficulty: 'Medium',
    objective: 'Use a part-to-part ratio to find the difference in size between two groups.',
    question:
      'Blue and Red Markers Ratio\nIn a box of 60 markers, the ratio of blue markers to red markers is 7:3. How many MORE blue markers are there than red markers?',
    visual: 'ratio:7:3|Blue|Red',
    options: [
      { label: 'A', text: '18' },
      { label: 'B', text: '42' },
      { label: 'C', text: '24' },
      { label: 'D', text: '30' },
    ],
    answer: 'C',
    explanation:
      'The ratio 7:3 means the markers are split into 7 + 3 = 10 equal "parts" in total. Since there are 60 markers total, each "part" represents 60 / 10 = 6 markers. The blue markers make up 7 parts, so blue = 7 x 6 = 42 markers. The red markers make up 3 parts, so red = 3 x 6 = 18 markers. To find how many MORE blue markers there are than red, subtract: 42 - 18 = 24.',
    analogy:
      "Imagine sorting 60 trading cards into two piles using a 7:3 ratio — for every 7 cards in the 'Blue' pile, there are 3 cards in the 'Red' pile. If you split the 60 cards into 10 equal groups of 6 (since 7+3=10 parts), the Blue pile gets 7 of those groups (42 cards) and the Red pile gets 3 groups (18 cards). The Blue pile has 42-18=24 more cards than Red.",
    trick:
      "💡 Math Trick: For ratio problems, ADD the numbers in the ratio together to find the TOTAL number of 'parts.' Divide the total amount by this number of parts to find what ONE part is worth, then multiply to find each group's actual amount.",
    hints: [
      'Hint 1: Add the two numbers in the ratio (7 and 3) together to find out how many equal "parts" the 60 markers are divided into.',
      'Hint 2: Find the value of ONE part (60 divided by the total parts), then use it to find the actual number of blue markers and red markers, and subtract.',
    ],
    wrongExplanations: {
      A: 'This is the number of RED markers (18), not the DIFFERENCE between blue and red. You still need to find the number of blue markers (42) and subtract 18 from it.',
      B: 'This is the number of BLUE markers (42), not the difference between blue and red. The question asks how many MORE blue markers there are, which requires subtracting the red count (18) from this.',
      D: 'This number doesn\'t match 42 - 18 = 24. It might come from using the wrong "part" value, like assuming each part is worth a different amount than 6.',
    },
    challenge: {
      question:
        'A bag of 80 candies has a ratio of chocolate candies to fruit candies of 5:3. How many MORE chocolate candies are there than fruit candies?',
      options: [
        { label: 'A', text: '20' },
        { label: 'B', text: '50' },
        { label: 'C', text: '30' },
        { label: 'D', text: '10' },
      ],
      answer: 'A',
      explanation:
        'The ratio 5:3 means there are 5+3=8 total parts. Each part = 80 / 8 = 10 candies. Chocolate = 5 x 10 = 50, Fruit = 3 x 10 = 30. The difference is 50 - 30 = 20.',
    },
  },
  {
    id: 39,
    topic: 'Logic',
    difficulty: 'Medium',
    objective: 'Arrange digits strategically into tens and ones places to create the smallest possible sum.',
    question:
      'Smallest Sum of Two 2-Digit Numbers\nUsing the digits 2, 3, 4, and 5 — each exactly once — to form two 2-digit numbers (in the form [_][_] + [_][_]), what is the smallest possible sum?',
    options: [
      { label: 'A', text: '59' },
      { label: 'B', text: '95' },
      { label: 'C', text: '57' },
      { label: 'D', text: '68' },
    ],
    answer: 'A',
    explanation:
      "To make the SMALLEST possible sum, we want to put the SMALLEST digits in the place values that are worth the MOST — that's the tens places, since each digit there is worth 10 times more than in the ones place. The two smallest digits are 2 and 3, so put one in each tens place: 2_ and 3_. The remaining digits, 4 and 5, go in the ones places: 24 and 35 (or 25 and 34 — either arrangement works). Adding them up: 24 + 35 = 59. (Or check the other way: 25 + 34 = 59 too!)",
    analogy:
      "This is the opposite of the 'biggest sum' trick! Imagine you're building two towers using big and small blocks, where the bottom block (tens place) counts 10 times more than the top block (ones place). To make the SHORTEST total height, you'd put your SMALLEST blocks on the bottom (tens place) where they count the most, and save the bigger blocks for the top (ones place) where they count less.",
    trick:
      "💡 Math Trick: For 'smallest sum' digit puzzles, place the SMALLEST available digits in the TENS places (since they're worth 10x there), and the LARGEST digits in the ones places — the exact opposite strategy from making the largest sum!",
    hints: [
      'Hint 1: Just like with the largest sum, think about WHERE each digit should go — but this time, you want the total to be as SMALL as possible.',
      'Hint 2: Put the two smallest digits (2 and 3) in the tens places of your two numbers, and the two largest digits (4 and 5) in the ones places. Then add the two numbers.',
    ],
    wrongExplanations: {
      B: 'This would come from putting the LARGEST digits in the tens places instead of the smallest — that\'s the strategy for making the LARGEST sum, not the smallest. For example, 53 + 42 = 95.',
      C: 'This number is close, but it doesn\'t come from a valid arrangement using exactly the digits 2, 3, 4, and 5 each once with the smallest-sum strategy. The correct minimum, using 2 and 3 in the tens places, is 59.',
      D: 'This comes from an arrangement like 23 + 45 = 68, where the digits 2 and 4 are placed in the tens places. This is a valid arrangement, but it\'s not the SMALLEST one — putting the two smallest digits (2 and 3) together in the tens places gives an even smaller sum of 59.',
    },
    challenge: {
      question:
        'Using the digits 1, 4, 6, and 9 — each exactly once — to form two 2-digit numbers, what is the SMALLEST possible sum?',
      options: [
        { label: 'A', text: '65' },
        { label: 'B', text: '105' },
        { label: 'C', text: '113' },
        { label: 'D', text: '159' },
      ],
      answer: 'A',
      explanation:
        'To get the smallest sum, put the smallest digits (1 and 4) in the tens places, and the largest digits (6 and 9) in the ones places: 16 + 49 = 65, or 19 + 46 = 65 (either arrangement gives the same total). The tens digits contribute (1+4) x 10 = 50, and the ones digits contribute 6+9 = 15, giving a total of 50 + 15 = 65.',
    },
  },
  {
    id: 40,
    topic: 'Geometry',
    difficulty: 'Hard',
    objective: 'Understand why a staircase-shaped outline has the same perimeter as its bounding rectangle.',
    question:
      'Staircase Perimeter\nA "staircase" shape has three steps. Each step is 6 cm wide and 3 cm high (so the staircase rises a total of 3 steps). What is the total perimeter (the distance all the way around the outside) of this staircase shape?',
    options: [
      { label: 'A', text: '36 cm' },
      { label: 'B', text: '54 cm' },
      { label: 'C', text: '48 cm' },
      { label: 'D', text: '27 cm' },
    ],
    answer: 'B',
    explanation:
      "Here's a clever trick for staircase shapes! If you slide all the horizontal (flat, sideways) edges of the steps together, they add up to exactly the TOTAL WIDTH of the staircase: 3 steps x 6 cm = 18 cm. Similarly, if you slide all the vertical (up-and-down) edges together, they add up to exactly the TOTAL HEIGHT: 3 steps x 3 cm = 9 cm. This means the staircase has the SAME perimeter as a plain rectangle that is 18 cm wide and 9 cm tall! Using the rectangle perimeter formula: 2 x (18 + 9) = 2 x 27 = 54 cm.",
    analogy:
      "Imagine walking along the edge of a staircase shape with your finger, going right, then up, then right, then up, and so on. If you could 'push' all your sideways movements together, they'd total the same distance as walking straight across the bottom. And if you pushed all your upward movements together, they'd total the same as walking straight up one side. So a staircase outline 'unfolds' into the same total distance as a rectangle around it!",
    trick:
      "💡 Math Trick: For ANY staircase-shaped outline, the perimeter equals the perimeter of the SMALLEST rectangle that could contain it! Add up the total width (all horizontal steps combined) and total height (all vertical steps combined), then use 2 x (width + height).",
    hints: [
      'Hint 1: Try imagining all the sideways (horizontal) parts of the staircase pushed together into one line, and all the up-and-down (vertical) parts pushed together into another line.',
      'Hint 2: The total horizontal distance equals 3 steps x 6 cm, and the total vertical distance equals 3 steps x 3 cm. Use these two totals in the rectangle perimeter formula: 2 x (total width + total height).',
    ],
    wrongExplanations: {
      A: 'This is just the TOTAL WIDTH doubled (2 x 18 = 36), but it forgets to include the vertical (height) parts of the staircase at all.',
      C: 'This might come from doubling just one of the totals incorrectly, or adding extra steps that aren\'t part of the actual staircase — but the correct total is 2 x (18+9) = 54, not 48.',
      D: 'This is the sum of total width and total height WITHOUT doubling (18 + 9 = 27). Remember, a perimeter goes all the way AROUND the shape, so you need to count the width and height TWICE each (like a rectangle).',
    },
    challenge: {
      question:
        'A staircase shape has 4 steps. Each step is 5 cm wide and 2 cm high. What is the total perimeter of this staircase shape?',
      options: [
        { label: 'A', text: '56 cm' },
        { label: 'B', text: '28 cm' },
        { label: 'C', text: '40 cm' },
        { label: 'D', text: '36 cm' },
      ],
      answer: 'A',
      explanation:
        'The total width = 4 x 5 = 20 cm, and the total height = 4 x 2 = 8 cm. Just like a rectangle, the perimeter = 2 x (width + height) = 2 x (20 + 8) = 2 x 28 = 56 cm.',
    },
  },
]
