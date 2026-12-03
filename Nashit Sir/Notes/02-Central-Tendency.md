# 2. Measures of Central Tendency

_Source pages: 9–17._

## Page 9 — Mean, median and mode

### 2.1 Measures of central tendency

The notes describe central tendency as finding one value that represents the entire dataset.

The page lists:

- Mean (average)
- Median
- Mode

A note says that these measures are useful when planning for masses rather than a specific individual.

### 2.2 Arithmetic mean

The arithmetic mean is the sum of all observations divided by the number of observations.

\[
AM=\frac{\sum x}{n}
\]

#### Example: response times

The data is:

\[
[10,12,18,16,14,15,20]
\]

The sum is:

\[
10+12+18+16+14+15+20=105
\]

Therefore:

\[
AM=\frac{105}{7}=15
\]

The page also shows a possible additional value `20` in a separate list; the worked calculation uses seven values and gives 15.

#### Use written in the notes

- Response time: average server response time in an API.

### 2.3 Outlier limits (cross-reference)

The page repeats the outlier formulas:

\[
UB=Q_3+1.5(IQR)
\]

\[
LB=Q_1-1.5(IQR)
\]

A sorted example list appears as:

\[
[10,12,14,15,16,18,20]
\]

The page marks first quartile, median and third quartile positions, but some intermediate calculations are overwritten. See the quartile section on page 7.

## Page 10 — Salary example and box plot

### 2.4 Salary data

The data line appears to be:

\[
[4.5,4.2,3.6,7.1,7.2,5,5.4,21.2,3.9,4.4,
4.5,4.7,4.5,4.6,4.8,3.9,4.0,4.8,4.1]
\]

Some values in the first line are circled and overwritten; the list is **[UNCLEAR – NEEDS CONFIRMATION]**.

The page records:

- Minimum = 3.6
- Maximum = 21.2
- Median = 4.5

The sorted values are written down the left side. The quartile positions are labelled:

- 25% — first quartile
- 50% — median
- 75% — third quartile

The page gives:

\[
IQR=0.9
\]

Lower outlier boundary:

\[
LB=Q_1-1.5(IQR)
\]

\[
=4.1-1.35=2.75
\]

Upper outlier boundary:

\[
UB=Q_3+1.5(IQR)
\]

\[
=5+1.35=6.35
\]

The value 21.2 is marked as an outlier in the box-plot sketch.

**Verification note:** The quartiles and IQR are transcribed from the page's working. Recalculate from the confirmed sorted raw list before using the result.

## Page 11 — Cumulative frequency and ogive

### 2.5 Weight data and cumulative frequency

The variable is labelled `weight`. The raw values are faint and partly obscured.

The grouped table reads:

| Class interval | Frequency \(f\) | Cumulative frequency \(CF\) |
|---|---:|---:|
| 46–50 | 3 | 3 |
| 51–55 | 2 | 5 |
| 56–60 | 2 | 7 |
| 61–65 (handwriting resembles 61–68) | 3 | 10 |
| 66–70 | 3 | 13 |

A cumulative-frequency curve (ogive) is drawn. The horizontal axis shows class values around 45, 50, 55, 60, 65 and 70; the vertical axis shows cumulative frequency.

### 2.6 Second cumulative-frequency example

The data appears to be:

\[
[78,77,79,81,80,85,86,77,79,84,89,88,91,92,76,86]
\]

The grouped table reads:

| Class | Frequency | Cumulative frequency |
|---|---:|---:|
| 75–80 | 7 | 7 |
| 81–85 | 3 | 10 |
| 86–90 | 4 | 14 |
| 91–95 | 2 | 16 |

An ogive is drawn using the cumulative frequencies.

## Page 12 — Geometric mean and harmonic mean

### 2.7 Geometric mean (GM)

For \(n\) positive values:

\[
GM=\sqrt[n]{x_1x_2x_3\cdots x_n}
\]

For two values:

\[
GM=\sqrt{AB}
\]

For three values:

\[
GM=\sqrt[3]{ABC}
\]

#### Uses written in the notes

- Percentage growth and decline.
- Average deficit.
- Calculation involving a floating-point rate (wording in the note is **[UNCLEAR – NEEDS CONFIRMATION]**).

### 2.8 Harmonic mean (HM)

The formula is:

\[
HM=\frac{n}{\frac1{x_1}+\frac1{x_2}+\cdots+\frac1{x_n}}
\]

#### Example

The notebook gives:

\[
HM=\frac{4}{\frac18+\frac1{10}+\frac1{12}+\frac1{15}}
\]

The denominator is:

\[
\frac{15+12+10+8}{120}=\frac{45}{120}
\]

Therefore:

\[
HM=\frac{4}{45/120}=\frac{480}{45}\approx10.67
\]

The written result is approximately 10.6.

#### Use written in the notes

- Calculating average speed.

### 2.9 Geometric mean of percentage rates

The page lists rates:

\[
[10\%,12\%,6\%,5\%,4\%]
\]

The harmonic-mean calculation written below is:

\[
HM=\frac{5}{\frac1{10}+\frac1{12}+\frac1{6}+\frac1{5}+\frac1{4}}
\]

\[
=\frac{5}{(6+5+10+12+15)/60}
=\frac{300}{48}=6.25\%
\]

The notebook labels the list `GM` in one place but performs the harmonic-mean formula. This is a naming inconsistency; the shown calculation is an HM calculation, not a geometric mean.

## Page 13 — Standard deviation

### 2.10 Standard deviation example 1

The page labels standard deviation as an average deviation of data points.

Data:

\[
[2,3,4,5,6,7,8,10,12]
\]

Mean:

\[
\bar{x}=\frac{57}{9}\approx6.33
\]

The table uses deviations from the mean rounded as if the mean were 6:

| \(x_i\) | \(x_i-\bar{x}\) as written | \((x_i-\bar{x})^2\) as written |
|---:|---:|---:|
| 2 | -4 | 16 |
| 3 | -3 | 9 |
| 4 | -2 | 4 |
| 5 | -1 | 1 |
| 6 | 0 | 0 |
| 7 | 2 | 4 |
| 8 | 1 | 1 |
| 10 | 4 | 16 |
| 12 | 6 | 36 |
| **Total** |  | **87** |

The notebook then calculates:

\[
\sigma=\sqrt{\frac{\sum(x-\bar{x})^2}{N}}
=\sqrt{\frac{87}{9}}\approx3.1
\]

**Mathematical correction:** The table's deviations correspond to a mean of 6, but the listed data have mean \(57/9\approx6.33\). The source's result is therefore an approximate/inconsistent worked example. Recomputing from the exact data gives a population standard deviation of approximately 3.20.

### 2.11 Mean deviation / average deviation example

Data:

\[
[2,4,6,8,10,12,14,16,18,20]
\]

The mean is:

\[
\bar{x}=\frac{110}{10}=11
\]

The page's table begins:

| \(x\) | \(x-\bar{x}\) | \((x-\bar{x})^2\) |
|---:|---:|---:|
| 2 | -9 | 81 |
| 4 | -7 | 49 |
| 6 | -5 | 25 |
| 8 | -3 | 9 |
| 10 | -1 | 1 |
| 12 | 1 | 1 |
| 14 | 3 | 9 |
| 16 | 5 | 25 |
| 18 | 7 | 49 |
| 20 | 9 | 81 |

The notebook notes a sum of squared deviations of 330 and an approximate result \(\sqrt{330/10}\approx5.8\). This is a standard-deviation calculation, not mean absolute deviation.

## Page 14 — Ogives and skewness

### 2.12 Ogive (less-than and greater-than curves)

The page contains a grouped table:

| Range | Frequency | Less-than CF | Greater-than CF |
|---|---:|---:|---:|
| 1–5 | 4 | 4 | 17 |
| 6–10 | 4 | 8 | 13 |
| 11–15 | 3 | 11 | 11 |
| 16–20 | 2 | 13 | 8 |
| 21–25 | 4 | 17 | 4 |

The less-than and greater-than ogives are drawn and their intersection is marked as the median.

The handwritten note says:

> Intersection of (less & greater) ogive gives median.

### 2.13 Skewness

The notes describe skewness as a distribution “bending to one side” and indicate that it changes the average/mean. A small asymmetric curve is drawn with a long tail.

The detailed labels on the sketch are **[UNCLEAR – NEEDS CONFIRMATION]**.

## Page 15 — Geometric mean worked example

The page shows a fifth-root calculation:

\[
GM=\sqrt[5]{18\times12\times6\times5\times4}
\]

The product is factorized in the handwritten working. Some factorization steps are overwritten. The final visible form appears to be:

\[
GM=\sqrt[5]{2^6\times5^2\times3^2}
\]

The page also lists values:

- 1st = 3.3 kg
- 2nd = 3.6 kg
- 3rd = 3.9 kg
- 4th = [UNCLEAR – NEEDS CONFIRMATION]

There are side calculations involving percentages and a value around 36.9; their relationship to the GM example is unclear.

**Verification note:** The initial five factors and the factorization do not clearly reconcile from the photograph. Preserve as a source example but verify the exact factors before using its final answer.

## Page 16 — Mode and compound growth

### 2.14 Mode

The notes define mode as:

> Value that appears most / high-frequency value.

Types listed:

- Bimodal
- Multimodal
- No modal

A note says modes are arranged alphabetically (likely when presenting categorical modes).

#### When to use mode

1. When checking the most frequently bought size in a stocking/inventory context.
2. When data is missing, the note suggests filling by mode.

The page also says mode is the only measure of central tendency that works for categorical data.

### 2.15 Compound growth formula

The page gives:

\[
P(t)=P_0\left(1+\frac{r}{100}\right)^n
\]

The example starts with \(P_0=10,000\), annual growth rate \(10\%\), and \(n=3\):

\[
10,000\left(1+\frac{1}{10}\right)^3
\]

\[
=10,000\left(\frac{11}{10}\right)^3
\]

\[
=10\times1331=13,310
\]

The result written is 13,310.

## Page 17 — Standard deviation and mode note

### 2.16 Standard deviation example

Data:

\[
[3,6,9,12,15,18,21,24,27,30]
\]

Mean:

\[
\bar{x}=16.5
\]

The table records deviations and squared deviations:

| Data \(x\) | \(x-\bar{x}\) | \((x-\bar{x})^2\) |
|---:|---:|---:|
| 3 | -13.5 | 182.25 |
| 6 | -10.5 | 110.25 |
| 9 | -7.5 | 56.25 |
| 12 | -4.5 | 20.25 |
| 15 | -1.5 | 2.25 |
| 18 | 1.5 | 2.25 |
| 21 | 4.5 | 20.25 |
| 24 | 7.5 | 56.25 |
| 27 | 10.5 | 110.25 |
| 30 | 13.5 | 182.25 |
| **Total** |  | **742.5** |

Population standard deviation:

\[
\sigma=\sqrt{\frac{742.5}{10}}
=\sqrt{74.25}\approx8.62
\]

### 2.17 Mode and missing values

The final note reads approximately:

> If we have missing values, then we put [them] into mode.

The exact intended procedure is not fully explained on the page.

## Supplementary AI/ML applications

- Mean, median and mode summarize a feature's typical value.
- Median is more robust than mean when a feature contains extreme outliers.
- Mode can be used for categorical features and simple categorical imputation.
- Geometric mean is useful for combining multiplicative growth factors.
- Harmonic mean is useful for averaging rates when the same amount of work/distance is involved.
- Standard deviation measures spread and is used in standardization and anomaly detection.
