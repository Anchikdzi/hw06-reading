# HW06 - Reading

## Description

This program calculates reading progress over one week and how many days it takes to finish a 200-page book.

## Reading rules

- Reading starts at 11 pages on day 1.
- Each day adds one more page.
- Day 4 is a rest day.
- Days with more than 13 pages are counted.
- The average is calculated using 6 reading days.
- The second loop adds 15 pages per day until 200 pages are reached.

## Trace Table

| Day | Pages | Sum |
| --- | ----: | --: |
| 1   |    11 |  11 |
| 2   |    12 |  23 |
| 3   |    13 |  36 |

## Results

```text
Total pages: 84
Days with more than 13 pages: 3
Average pages: 14
Days to finish the book: 14
Pages read in total: 210
```

## Conclusion

I used a `for` loop to calculate the weekly reading progress and a `while` loop to calculate how many days are needed to finish the book.
