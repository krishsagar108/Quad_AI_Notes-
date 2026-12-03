# 3. Measures of Dispersion

_Source pages: 18–20 and 25–26._

## Page 18 — Variance and standard deviation

### 3.1 Variance

The notebook gives the population variance formula:

\[
\sigma^2=\frac{\sum(x-\bar{x})^2}{n}
\]

A small example uses:

\[
[2,4,6,8,10]
\]

Mean:

\[
\bar{x}=\frac{2+4+6+8+10}{5}=6
\]

| \(x\) | \(x-\bar{x}\) | \(|x-\bar{x}|\) | \((x-\bar{x})^2\) |
|---:|---:|---:|---:|
| 2 | -4 | 4 | 16 |
| 4 | -2 | 2 | 4 |
| 6 | 0 | 0 | 0 |
| 8 | 2 | 2 | 4 |
| 10 | 4 | 4 | 16 |
| **Total** |  |  | **40** |

Variance:

\[
\sigma^2=\frac{40}{5}=8
\]

Standard deviation:

\[
\sigma=\sqrt{8}=2\sqrt{2}\approx2.828
\]

### 3.2 Example 1

Data:

\[
[60,40,80,70,50,60]
\]

Mean:

\[
\bar{x}=\frac{360}{6}=60
\]

| \(x_i\) | \(x_i-\bar{x}\) | \(|x_i-\bar{x}|\) | \((x_i-\bar{x})^2\) |
|---:|---:|---:|---:|
| 60 | 0 | 0 | 0 |
| 40 | -20 | 20 | 400 |
| 80 | 20 | 20 | 400 |
| 70 | 10 | 10 | 100 |
| 50 | -10 | 10 | 100 |
| 60 | 0 | 0 | 0 |
| **Total** |  | **60** | **1,000** |

Mean absolute deviation:

\[
MAD=\frac{60}{6}=10
\]

Population variance:

\[
\sigma^2=\frac{1000}{6}\approx166.67
\]

Population standard deviation:

\[
\sigma=\sqrt{166.67}\approx12.91
\]

The page records these values.

### 3.3 Example 2

Data:

\[
[60,20,100,80,40,60]
\]

Mean:

\[
\bar{x}=\frac{360}{6}=60
\]

| \(x_i\) | \(x_i-\bar{x}\) | \(|x_i-\bar{x}|\) | \((x_i-\bar{x})^2\) |
|---:|---:|---:|---:|
| 60 | 0 | 0 | 0 |
| 20 | -40 | 40 | 1600 |
| 100 | 40 | 40 | 1600 |
| 80 | 20 | 20 | 400 |
| 40 | -20 | 20 | 400 |
| 60 | 0 | 0 | 0 |
| **Total** |  | **120** | **4,000** |

Mean absolute deviation:

\[
MAD=\frac{120}{6}=20
\]

Population variance:

\[
\sigma^2=\frac{4000}{6}\approx666.67
\]

Population standard deviation:

\[
\sigma=\sqrt{666.67}\approx25.82
\]

The page's final value is approximately 25.85.

## Page 19 — Mean absolute deviation

### 3.4 Mean absolute deviation (MAD)

The notes explain that positive and negative deviations can cancel if they are simply added. Therefore, take absolute values.

The formula is:

\[
MAD=\frac{\sum|x-\bar{x}|}{n}
\]

For frequency data, the weighted form is:

\[
MAD=\frac{\sum f|x-\bar{x}|}{\sum f}
\]

The page notes that the absolute value makes deviations non-negative.

#### Example

Data:

\[
[5,4,6,3,7]
\]

Mean:

\[
\bar{x}=\frac{5+4+6+3+7}{5}=5
\]

| \(x\) | \(x-\bar{x}\) | \(|x-\bar{x}|\) |
|---:|---:|---:|
| 5 | 0 | 0 |
| 4 | -1 | 1 |
| 6 | 1 | 1 |
| 3 | -2 | 2 |
| 7 | 2 | 2 |
| **Total** | **0** | **6** |

\[
MAD=\frac{6}{5}=1.2
\]

The page also writes the standard-deviation formula:

\[
\sigma=\sqrt{\frac{\sum(x-\bar{x})^2}{n}}
\]

#### Additional dataset on the page

A second example begins with:

\[
[300,150,360,420,120,180,300,400]
\]

The mean written is 278.75. A table of absolute deviations is started, but several row calculations and the final total are difficult to read. Marked **[UNCLEAR – NEEDS CONFIRMATION]**.

## Page 20 — Measures of dispersion and IQR

### 3.5 Measures of dispersion

The page lists the following measures of spread:

- Variance
- Standard deviation
- Mean absolute deviation
- Mean deviation

### 3.6 Central tendency and dispersion

The notes distinguish:

- **Central tendency:** tells where the data is centred.
- **Dispersion:** tells how much observations vary around that centre.

### 3.7 Range — advantages and limitations

The notebook notes that range is:

- Outlier-sensitive.
- Not representative of the full distribution / cannot reflect the distribution of all the data.

### 3.8 IQR and outlier bounds

Data:

\[
[10,12,14,15,16,16,17,18,20,21,22,25,26,28,30]
\]

The page records:

- Maximum = 30
- Minimum = 10
- Range = 20
- Mean \(\approx19.33\)
- Median = 18
- First quartile \(Q_1=15\)
- Third quartile \(Q_3=25\)
- IQR = 10

Lower bound:

\[
LB=Q_1-1.5(IQR)
\]

\[
=15-1.5(10)=0
\]

Upper bound:

\[
UB=Q_3+1.5(IQR)
\]

\[
=25+1.5(10)=40
\]

The source page lists the values 10, 12, 14, 15, 16, 16, 17, 18, 20, 21, 22, 25, 26, 28 and 30 vertically beside the calculations.

## Page 25 — Population and sample variance

### 3.9 Population variance

\[
\sigma^2=\frac{\sum(x-\bar{x})^2}{N}
\]

The notes label this as population variance.

### 3.10 Sample variance

\[
s^2=\frac{\sum(x-\bar{x})^2}{n-1}
\]

The page labels this as sample variance and notes the \(n-1\) denominator as Bessel's correction.

### 3.11 Percentile-position formula repeated

\[
\text{Position of percentile}=\frac{P}{100}(n+1)
\]

The note describes percentile as a position/standing relative to the total students or observations; wording is partly unclear.

#### Example 1

Data:

\[
[8,5,2,10,6]
\]

Sorted:

\[
[2,5,6,8,10]
\]

For \(P=3\) (3rd percentile):

\[
\text{Position}=\frac{3}{100}(5+1)=0.18
\]

The page's interpolation marks are faint; it appears to illustrate a position before the first observation.

#### Example 2

The page lists positions 1–6 with values:

\[
[10,20,30,40,50,60]
\]

For \(P=90\):

\[
\text{Position}=\frac{90}{100}(6+1)=6.3
\]

The page notes this as a positional percentile example and shows interpolation between 50 and 60 for another percentile.

## Page 26 — Mean deviation and quartile deviation

### 3.12 Example with values \(t_2\)

Data:

\[
t_2=[240,260,250,250,260,240,300]
\]

The page calculates:

\[
\bar{x}=\frac{1800}{7}\approx257.1
\]

The table begins:

| Value | \(x-\bar{x}\) as written | \(|x-\bar{x}|\) |
|---:|---:|---:|
| 240 | -19.1 | 19.1 |
| 260 | 0.9 | 0.9 |
| 250 | -9.1 | 9.1 |
| 250 | -9.1 | 9.1 |
| 260 | 0.9 | 0.9 |
| 240 | -19.1 | 19.1 |
| 300 | 40.9 | 40.9 |

The mean-deviation sum is not fully legible. The exact final result is **[UNCLEAR – NEEDS CONFIRMATION]**.

### 3.13 Second table

A second table uses values that appear to be:

\[
[20,40,60,25,30,45,50]
\]

The page records:

\[
\bar{x}=\frac{270}{7}\approx38.5
\]

A table contains \(x_i\), \(x_i-\bar{x}\), \(|x_i-\bar{x}|\), and \((x_i-\bar{x})^2\). Some values are overwritten; the table's exact row order and totals are **[UNCLEAR – NEEDS CONFIRMATION]**.

The page writes:

\[
\sigma^2=176.5
\]

\[
\sigma\approx13.28
\]

### 3.14 Semi-quartile deviation / quartile deviation

The formula shown is:

\[
QD=\frac{IQR}{2}=\frac{Q_3-Q_1}{2}
\]

The final note says MAD (median absolute deviation) can also be used, especially when there are many outliers.

## Supplementary AI/ML applications

- Variance and standard deviation quantify feature spread.
- Standard deviation is used in z-score standardization.
- IQR is robust to extreme observations and is useful for outlier screening.
- MAD is another robust spread measure, especially when the data contains outliers.
- Population and sample variance differ in denominator: \(N\) versus \(n-1\).
