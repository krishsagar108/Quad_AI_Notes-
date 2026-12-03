# 4. Scatter Plots, Percentiles and Deciles

_Source pages: 21–24._

## Page 21 — Scatter plot

### 4.1 Scatter plot data

The notebook lists paired \(x\) and \(y\) values:

| \(x\) | \(y\) |
|---:|---:|
| 25 | 2 |
| 30 | 5 |
| 32 | 6 |
| 35 | 8 |
| 36 | 8 |
| 39 | 9 |
| 42 | 11 |
| 45 | 12 |
| 48 | 14 |

The scatter plot has \(x\) along the horizontal axis and \(y\) along the vertical axis. The plotted points show a generally increasing relationship.

The horizontal-axis label appears to be “Age”.

## Page 22 — Percentile rank and percentile position

### 4.2 Percentile rank

The data appears to be:

\[
[60,65,69,72,78,77,82,82,85,87,92,93]
\]

The page gives a percentile-rank formula in the form:

\[
PR=\frac{x}{n}\times100
\]

The example uses:

\[
\frac{6}{12}\times100=50\%
\]

The exact definition of \(x\) (number of observations below or at a target score) is not fully written; this formula should be interpreted using the convention taught in class.

### 4.3 Position of a percentile

The notes use:

\[
\text{Position}=\frac{P}{100}(n+1)
\]

An example labelled 75th percentile shows:

\[
\frac{75}{100}(13)=9.75
\]

The notes illustrate interpolation between the 9th and 10th ordered observations.

### 4.4 Another percentile-rank example

A second data list appears to be:

\[
[25,27,28,29,30,31,33,37,39,44,49,55,77,80]
\]

The page calculates:

\[
PR=\frac{11}{14}\times100\approx78.57\%
\]

A separate interpolation is written:

\[
85+0.2(7.5)=86.5
\]

The exact link between the interpolation values and the preceding list is not explicit.

### 4.5 Percentage of return / position note

The bottom line appears as:

\[
\frac{80}{100}\times15=12
\]

A boxed `55` is written nearby. The context of this calculation is **[UNCLEAR – NEEDS CONFIRMATION]**.

## Page 23 — Deciles

### 4.6 Position of a decile

The formula is:

\[
\text{Position of }D_k=\frac{k(n+1)}{10}
\]

#### Example 1

Data:

\[
[2,4,6,6,8,9]
\]

For the first decile:

\[
\text{Position of }D_1=\frac{1(6+1)}{10}=0.7
\]

The handwriting appears to use \(7/10\), and an interpolation example is shown around the first observations. The exact written result appears to be 7.8, but this is inconsistent with the displayed data and position; mark **[UNCLEAR – NEEDS CONFIRMATION]**.

#### Example 2

Data:

\[
[10,12,20,40,42,48,62,69,78,82,88,91,92]
\]

The page states \(n=13\).

For the fifth decile:

\[
\text{Position of }D_5=\frac{5(14)}{10}=7
\]

The 7th value is 62, so:

\[
D_5=62
\]

For the eighth decile:

\[
\text{Position of }D_8=\frac{8(14)}{10}=11.2
\]

Interpolation between the 11th value (88) and 12th value (91):

\[
D_8=88+0.2(91-88)
\]

\[
=88+0.6=88.6
\]

This matches the boxed result on the page.

## Page 24 — Percentile calculations

### 4.7 Percentile example

The first list is written as:

\[
[5,10,15,20,25,30,35,40,45,50]
\]

For the 90th percentile:

\[
\text{Position}=\frac{90}{100}(10+1)=9.9
\]

The 9th and 10th values are 45 and 50. Interpolate:

\[
P_{90}=45+0.9(50-45)
\]

\[
=45+4.5=49.5
\]

### 4.8 Percentile with a cutoff

A second list appears to be:

\[
[91,95,96,96,97,98,98,98,99,99,99]
\]

The page gives:

- \(n=11\)
- Cutoff percentile = 93

Position:

\[
\frac{93}{100}(11+1)=0.93\times12=11.16
\]

The note says that if the calculated position goes beyond the frequency/available observations, interpolation cannot be performed as shown. A final line says `P93 = 99`, but this conclusion should be checked against the class's percentile convention.

## Supplementary AI/ML applications

- Scatter plots help inspect relationships between two numerical features.
- Percentiles are used to understand a value's relative position in a dataset.
- Deciles divide ordered data into ten parts.
- Percentile thresholds can be used in ranking, test-score analysis, and monitoring model latency or service-level metrics.
