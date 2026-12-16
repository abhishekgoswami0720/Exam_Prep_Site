/* ---------- Syllabus structure: BCSC 0708 Introduction to Machine Learning ---------- */
const MODS = [
  { id: 'm1', n: 'Module I', t: 'ML basics, Python for data science, preprocessing, regression, validation and performance measures' },
  { id: 'm2', n: 'Module II', t: 'Dimensionality reduction, SVM, decision tree, Naive Bayes, KNN, clustering, ensembles, XAI, ethics, NLP' },
  { id: 'm3', n: 'Lab', t: 'BCSC 0731 lab experiments and viva' }
];
const CHS = [
  { id: 'c1', m: 'm1', t: 'Introduction to machine learning' },
  { id: 'c2', m: 'm1', t: 'Python for data science' },
  { id: 'c3', m: 'm1', t: 'Data preprocessing and feature engineering' },
  { id: 'c4', m: 'm1', t: 'Regression and gradient descent' },
  { id: 'c5', m: 'm1', t: 'Validation, bias-variance and performance measures' },
  { id: 'c6', m: 'm2', t: 'Dimensionality reduction' },
  { id: 'c7', m: 'm2', t: 'Supervised classification' },
  { id: 'c8', m: 'm2', t: 'Unsupervised learning: clustering' },
  { id: 'c9', m: 'm2', t: 'Ensemble learning' },
  { id: 'c10', m: 'm2', t: 'Explainable AI and ethics in AI' },
  { id: 'c11', m: 'm2', t: 'Text classification (NLP) and neural network basics' },
  { id: 'c12', m: 'm3', t: 'Lab experiments and viva' }
];
const TOPICS = [];
const add = t => TOPICS.push(t);

/* ================= MODULE I ================= */
add({
  id: 'mlintro', ch: 'c1', co: 'CO1', title: 'What is machine learning? Programming vs ML approach',
  ex: `<p><b>Machine learning (ML)</b> means we do not write the rules ourselves. We show the computer many examples (data) and it finds the pattern by itself. That learned pattern is called a <b>model</b>, for example a line y = wx + b.</p>
<p>In the <b>traditional (programming) approach</b> a person writes if-then rules: Data + Rules → Answers. In the <b>ML approach</b> we give data and the correct answers, and the computer produces the rules: Data + Answers → Model (rules). Then the model is used on new data.</p>
<p>Every learning problem has three <b>components</b>: (1) <b>Data</b> – the examples; (2) <b>Model</b> – the form of the pattern (line, tree, …); (3) <b>Error (loss) function</b> – a formula that measures how wrong the model is, so training can reduce it. A <b>basic learner</b> is the simplest model that can learn from data, such as a straight line or a one-split tree (stump).</p>
<p><b>Spam filter example.</b> Programming approach: you write rules like "if the subject has FREE and many links → spam". Spammers change words and the rules break. ML approach: collect thousands of emails labelled spam / not spam (data), choose a classifier such as Naive Bayes or logistic regression (model), and minimise misclassifications or log loss (error function). When new spam appears you just retrain.</p>
<p><b>Applications:</b> spam filtering, face unlock, YouTube/Netflix recommendations, self-driving cars, medical diagnosis, house price prediction, fraud detection, voice assistants, machine translation.</p>`,
  defs: [['Machine learning', 'A field of AI where a computer learns patterns from data and improves with experience, instead of being explicitly programmed with rules.'], ['Model', 'The mathematical function learned from data, e.g. ŷ = wx + b.'], ['Training', 'Showing data to the model so it adjusts its parameters to reduce error.'], ['Testing', 'Checking the trained model on new, unseen data.'], ['Error / loss function', 'A formula measuring how far predictions are from the true values, e.g. squared error (y − ŷ)².'], ['Basic learner', 'The simplest model able to learn from data (a line, a single-split tree).'], ['Pattern', 'A relationship that repeats in the data.']],
  f: ['Traditional: Data + Rules → Answers', 'ML: Data + Answers → Model (rules)'],
  tb: [{ c: 'Traditional programming vs machine learning', h: ['Point', 'Programming approach', 'ML approach'], r: [['Who makes rules', 'Human writes if-then rules', 'Model learns rules from data'], ['Input / output', 'Data + rules → answer', 'Data + answers → model'], ['Best for', 'Fixed, well-known logic (tax calculator)', 'Complex, changing problems (spam, faces)'], ['Change in problem', 'Rewrite rules by hand', 'Retrain on new data'], ['Many rules', 'Hard to maintain', 'Handled automatically'], ['Example', 'Calculator, simple expert system', 'Spam filter, recommendation, face recognition']] }],
  dg: [{ c: 'Programming approach (top) vs ML approach (bottom). Draw this for any "programming vs ML" question.', s: () => SV(520, 170, R(10, 15, 110, 46, 'Data') + R(140, 15, 120, 46, 'Rules (human)') + L('120,38', '140,38') + L('260,38', '300,38') + L('294,33', '300,38', '294,43') + R(300, 15, 100, 46, 'Program') + L('400,38', '430,38') + L('424,33', '430,38', '424,43') + R(430, 15, 80, 46, 'Answers') +
      R(10, 105, 110, 46, 'Data') + R(140, 105, 120, 46, 'Answers (labels)') + L('120,128', '140,128') + L('260,128', '300,128') + L('294,123', '300,128', '294,133') + R(300, 105, 100, 46, 'ML training', 'g1') + L('400,128', '430,128') + L('424,123', '430,128', '424,133') + R(430, 105, 80, 46, 'Model', 'g0'), 'Programming approach vs machine learning approach') }],
  sv: [{ q: '2026-27 paper Q1 (3 marks): Differentiate the programming approach and the ML approach. For a spam filter, identify the data, model and error function.', a: `<p><b>Programming approach:</b> a person writes fixed rules (if subject contains "FREE" → spam). Data + rules → answer. Hard to update when spammers change tricks.</p><p><b>ML approach:</b> the system learns rules from labelled examples. Data + answers → model. It adapts by retraining.</p><p><b>Spam filter:</b></p><ul><li><b>Data:</b> many emails with features (words, links, sender, subject) and labels spam / not spam.</li><li><b>Model:</b> a classifier such as Naive Bayes or logistic regression that maps features → spam / not spam.</li><li><b>Error function:</b> misclassification rate or log loss (binary cross-entropy) that training minimises.</li></ul>` }],
  mk: ['Writing "ML = AI" – ML is a subset of AI.', 'Forgetting the error function when asked for the components of a learning problem.', 'Giving only definitions in a 3-mark difference question – make a 3–4 row table.'],
  can: ['Define ML, model, training and testing', 'Draw the programming vs ML diagram', 'Name the 3 components of a learning problem with a spam example', 'List 5 applications of ML']
});

add({
  id: 'types', ch: 'c1', co: 'CO1', title: 'Types of learning, data types, features and the ML pipeline',
  ex: `<p><b>Supervised learning:</b> every training row has input features <i>and</i> the correct output (label). The model learns input → output. Two kinds: <b>regression</b> (predict a number, e.g. house price) and <b>classification</b> (predict a class, e.g. spam / not spam).</p>
<p><b>Unsupervised learning:</b> no labels. The goal is to find hidden groups or structure, e.g. clustering customers. <b>Semi-supervised:</b> a little labelled data plus a lot of unlabelled data. <b>Reinforcement learning:</b> an agent acts in an environment, gets a reward for good actions and a penalty for bad ones, and learns to maximise total reward (game-playing AI, robots).</p>
<p><b>Data types:</b> continuous (any value in a range: height), discrete (countable: number of rooms), categorical (names: Red, Delhi), numerical (int/float).</p>
<p>A <b>feature</b> is one input column. A <b>feature vector</b> is the list of all features of one row, e.g. [2500 sq ft, Mathura, 3 rooms]. The number of features is the <b>dimension</b> of the data.</p>
<p><b>ML pipeline:</b> problem statement → data collection → data analysis (graphs, statistics) → preprocessing (missing values, duplicates, outliers, wrong types, encoding) → feature engineering / scaling → train-test split → model training → testing / evaluation → deployment.</p>`,
  defs: [['Supervised learning', 'Learning from labelled data (inputs with correct outputs).'], ['Unsupervised learning', 'Learning patterns from unlabelled data.'], ['Semi-supervised learning', 'Uses a small labelled set plus a large unlabelled set.'], ['Reinforcement learning', 'An agent learns by trial and error using rewards and penalties.'], ['Label', 'The correct output column (target, dependent variable).'], ['Feature', 'One input variable (independent variable).'], ['Feature vector', 'All feature values of one sample written as a vector.'], ['Regression', 'Supervised task predicting a continuous number.'], ['Classification', 'Supervised task predicting a category / class.']],
  f: ['Dimension of data = number of input features'],
  tb: [{ c: 'Regression vs classification', h: ['Point', 'Regression', 'Classification'], r: [['Output', 'Continuous number', 'Category / class'], ['Example', 'House price, salary, temperature', 'Spam / not spam, pass / fail'], ['Algorithms', 'Linear, polynomial, SVR, tree regressor', 'Logistic regression, SVM, decision tree, Naive Bayes, KNN'], ['Metrics', 'MSE, MAE, RMSE, R²', 'Accuracy, precision, recall, F1']] },
  { c: 'Types of learning', h: ['Type', 'Data', 'Goal', 'Example'], r: [['Supervised', 'Labelled', 'Predict output', 'Price prediction, spam'], ['Unsupervised', 'Unlabelled', 'Find groups / structure', 'Customer segments'], ['Semi-supervised', 'Few labels + many unlabelled', 'Use cheap unlabelled data', 'Photo tagging'], ['Reinforcement', 'Rewards from environment', 'Maximise reward', 'Game AI, robot walking']] }],
  dg: [{ c: 'Types of machine learning (draw as a tree).', s: () => TREE(520, 200, [{ x: 260, y: 26, t: 'Machine learning' }, { x: 70, y: 100, t: 'Supervised' }, { x: 205, y: 100, t: 'Unsupervised' }, { x: 340, y: 100, t: 'Semi-supervised' }, { x: 460, y: 100, t: 'Reinforcement' }, { x: 40, y: 170, t: 'Regression', leaf: 1 }, { x: 140, y: 170, t: 'Classification', leaf: 1 }, { x: 240, y: 170, t: 'Clustering', leaf: 1 }, { x: 460, y: 170, t: 'Reward / penalty', leaf: 1 }], [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [1, 6], [2, 7], [4, 8]], 'Types of machine learning') },
  { c: 'The ML pipeline: the order of steps in any ML project.', s: () => FLOW(['Problem', 'Collect data', 'Analyse data', 'Preprocess', 'Feature eng. / scaling', 'Train-test split', 'Train model', 'Evaluate'], 'ML pipeline', { per: 4 }) }],
  sv: [{ q: 'Identify features and label: a dataset has Area, Location, Rooms and Price. What type of problem is it?', a: 'Features (independent): Area, Location, Rooms. Label (dependent): Price. Price is a continuous number, so this is a supervised regression problem. The feature vector of one house could be [2500, Mathura, 3].' }],
  mk: ['Calling clustering "classification" – clustering has no labels.', 'Saying reinforcement learning uses labelled data – it uses rewards.', 'Mixing up discrete (countable numbers) and categorical (names).'],
  can: ['Explain the 4 types of learning with an example each', 'Differentiate regression and classification', 'Define feature, feature vector and label', 'Write the ML pipeline steps in order']
});

/* ---------- Python for data science ---------- */
add({
  id: 'numpy', ch: 'c2', co: 'CO1', title: 'NumPy and Jupyter Notebook',
  ex: `<p><b>NumPy</b> (Numerical Python) gives fast arrays and maths. It is much faster than Python lists because its loops run in C. An <b>ndarray</b> is an n-dimensional array: 1-D = vector, 2-D = matrix. <b>Shape</b> gives the size, e.g. (3, 2) = 3 rows, 2 columns. <b>Vectorisation</b> means one operation acts on the whole array without a loop (a * 2).</p>
<p>Useful functions: <code>np.array</code>, <code>np.zeros</code>, <code>np.ones</code>, <code>np.arange(0,10,2)</code>, <code>np.linspace(0,1,5)</code>, <code>a.reshape(2,2)</code>, <code>a.sum()</code>, <code>a.mean()</code>, <code>a.std()</code>, <code>a.max()</code>, <code>a.argmax()</code> (index of the max), <code>m.T</code> (transpose), <code>m @ m</code> (matrix multiply), <code>np.linalg.inv(m)</code> (inverse), boolean filtering <code>a[a &gt; 2]</code>.</p>
<p><b>Jupyter Notebook</b> is a browser coding environment. Code is written in <b>cells</b>; each cell runs on its own (Shift + Enter) and the output (table, graph) shows right below it. <b>Markdown cells</b> hold notes. The <b>kernel</b> is the Python process running behind the notebook; restarting it clears all variables. Files are saved as <code>.ipynb</code>.</p>`,
  defs: [['NumPy', 'Python library for fast numerical arrays and linear algebra.'], ['ndarray', 'NumPy’s n-dimensional array of same-type values.'], ['Shape', 'Tuple giving the size of each array dimension.'], ['Vectorisation', 'Applying an operation to a whole array at once, without loops.'], ['argmax()', 'Returns the index of the largest element.'], ['Jupyter Notebook', 'Browser-based notebook with code and markdown cells, run one at a time.'], ['Kernel', 'The background Python process that executes notebook cells.']],
  f: [],
  tb: [{ c: 'Common NumPy calls', h: ['Code', 'Result'], r: [['np.arange(0, 10, 2)', '[0 2 4 6 8]'], ['np.linspace(0, 1, 5)', '[0. 0.25 0.5 0.75 1.]'], ['np.zeros((2,3))', '2 × 3 matrix of zeros'], ['a = np.array([1,2,3,4]); a * 2', '[2 4 6 8]'], ['a.reshape(2,2)', '[[1 2] [3 4]]'], ['a[a > 2]', '[3 4]'], ['m.T, m @ m, np.linalg.inv(m)', 'transpose, matrix product, inverse']] }],
  dg: [],
  sv: [{ q: '2024-25 paper Q11 (5 marks) part (b): For X = [1,2,3,4,5,6,4,3,7,8,9,0,12,13,14,15] write NumPy code to find the maximum value and its index.', a: `<pre>import numpy as np
X = np.array([1,2,3,4,5,6,4,3,7,8,9,0,12,13,14,15])
print(X.max())      # 15
print(X.argmax())   # 15  (index counted from 0)
print(np.max(X), np.argmax(X))   # same with functions</pre><p>The array has 16 elements (index 0 to 15). The largest value 15 is the last element, so its index is 15. Part (a) on loc vs iloc is solved under the Pandas topic.</p>` }],
  mk: ['Thinking argmax returns the maximum value – it returns the index.', 'Forgetting that indexing starts at 0.', 'Using * for matrix multiplication – use @ or np.dot.'],
  can: ['Create arrays with array, zeros, arange, linspace', 'Use shape, reshape, sum, mean, max, argmax', 'Explain vectorisation', 'Describe Jupyter cells, kernel and Shift + Enter']
});

add({
  id: 'pandas', ch: 'c2', co: 'CO1', title: 'Pandas and Matplotlib',
  ex: `<p><b>Pandas</b> handles tables, like Excel in Python. A <b>Series</b> is one column (1-D). A <b>DataFrame</b> is a whole table (2-D) with row labels (index) and column names.</p>
<p>Everyday calls: <code>pd.read_csv("data.csv")</code>, <code>df.head()</code>, <code>df.shape</code>, <code>df.info()</code> (types, non-null counts), <code>df.describe()</code> (mean, std, min, quartiles, max), <code>df.isnull().sum()</code>, <code>df.dropna()</code>, <code>df.fillna(value)</code>, <code>df.drop_duplicates()</code>, <code>pd.get_dummies(df, columns=[...])</code> (one-hot), <code>df.groupby("City")["Salary"].mean()</code>.</p>
<p><b>loc vs iloc:</b> <code>df.loc</code> selects by <b>label</b> (index names and column names; the end of a slice is <i>included</i>). <code>df.iloc</code> selects by <b>integer position</b> (0, 1, 2…; the end of a slice is <i>excluded</i>, like Python lists).</p>
<p><b>Matplotlib</b> (module <code>pyplot</code>) draws graphs: <code>plt.plot</code> line, <code>plt.scatter</code> scatter, <code>plt.hist</code> histogram, <code>plt.boxplot</code> box plot, <code>plt.bar</code> bar chart, then labels and <code>plt.show()</code>.</p>`,
  defs: [['Pandas', 'Python library for tabular data (Series and DataFrame).'], ['Series', 'One-dimensional labelled column of data.'], ['DataFrame', 'Two-dimensional labelled table of rows and columns.'], ['df.loc', 'Label-based selection; slice end included.'], ['df.iloc', 'Integer position-based selection; slice end excluded.'], ['Matplotlib', 'Python plotting library; pyplot gives MATLAB-style plotting functions.']],
  f: [],
  tb: [{ c: 'loc vs iloc', h: ['Point', 'df.loc', 'df.iloc'], r: [['Selects by', 'Labels (index / column names)', 'Integer positions'], ['Slice end', 'Included: loc[0:2] gives 3 rows', 'Excluded: iloc[0:2] gives 2 rows'], ['Boolean mask', 'Yes: df.loc[df.Age > 25]', 'Needs .values'], ['Example', 'df.loc[2, "Age"]', 'df.iloc[2, 1]']] },
  { c: 'Which graph to draw', h: ['Want to see', 'Graph', 'Matplotlib'], r: [['Distribution / skewness', 'Histogram', 'plt.hist'], ['Outliers (IQR)', 'Box plot', 'plt.boxplot'], ['Relation of two variables', 'Scatter plot', 'plt.scatter'], ['Change over time / epochs', 'Line graph', 'plt.plot'], ['Compare categories', 'Bar chart', 'plt.bar']] }],
  dg: [],
  sv: [{ q: '2024-25 paper Q11 (5 marks): Differentiate df.loc and df.iloc with an example. Write NumPy code to find the maximum and its index for the given array.', a: `<p><b>df.loc</b> is label-based, <b>df.iloc</b> is position-based.</p><pre>import pandas as pd
df = pd.DataFrame({"Name": ["A","B","C","D"], "Age": [21, 25, 30, 28]},
                  index=["r1","r2","r3","r4"])
df.loc["r2":"r3", "Age"]   # labels; r3 included -> 25, 30
df.iloc[1:3, 1]            # positions 1,2 (3 excluded) -> 25, 30
df.loc[df["Age"] > 24]     # boolean filter by condition</pre><p>NumPy part: <code>X.max()</code> = 15 and <code>X.argmax()</code> = 15 (see the NumPy topic).</p><p>Key points to write: loc uses names and includes the slice end; iloc uses 0-based integers and excludes the end; loc accepts boolean masks directly.</p>` }],
  mk: ['Saying iloc includes the slice end.', 'Using df["row"] to select a row – that selects a column.', 'Forgetting plt.show() or axis labels in code answers.'],
  can: ['Explain Series and DataFrame', 'Write loc vs iloc with an example', 'Use isnull, fillna, dropna, get_dummies, groupby', 'Pick the right Matplotlib graph for a purpose']
});

/* ---------- Preprocessing ---------- */
add({
  id: 'prepro', ch: 'c3', co: 'CO2', title: 'Data preprocessing pipeline, train-test split and data leakage',
  ex: `<p><b>Data preprocessing</b> means cleaning and preparing data before training, because models only understand clean numbers. The syllabus lists six steps:</p>
<ol><li><b>Import libraries</b> – numpy, pandas, sklearn.</li><li><b>Import the dataset</b> – <code>pd.read_csv</code>; split into X (features) and y (target).</li><li><b>Handle missing data (imputation)</b> – SimpleImputer with mean / median / most_frequent.</li><li><b>Encode categorical data</b> – one-hot for nominal inputs, ordinal / label encoding for ordered values and the target.</li><li><b>Split into training and test sets</b> – e.g. 80:20 with <code>train_test_split</code>.</li><li><b>Feature scaling</b> – StandardScaler or MinMaxScaler, <i>after</i> the split.</li></ol>
<p><b>fit</b> learns parameters from data (mean, SD, categories). <b>transform</b> applies them. <b>fit_transform</b> does both. The scaler (and imputer) must be fitted <b>only on the training set</b> and then used to transform the test set. If you fit on all data, the test set's mean and spread leak into training (<b>data leakage</b>); the test score then looks better than real-world performance.</p>
<p><code>random_state</code> fixes the random split so results are reproducible. One-hot dummy columns (0/1) are usually not scaled.</p>`,
  defs: [['Data preprocessing', 'Cleaning and transforming raw data so it is suitable for a model.'], ['Imputation', 'Filling missing values with an estimate (mean, median, mode, KNN).'], ['Train-test split', 'Dividing data into a part to train on and a held-out part to test on.'], ['fit / transform', 'fit learns parameters from data; transform applies them to data.'], ['Data leakage', 'Information from the test set (or future) reaching the training process, giving over-optimistic results.']],
  f: ['Typical split: 80% train, 20% test (test_size = 0.2)'],
  tb: [{ c: 'Which tool for which column (bank loan example)', h: ['Column', 'Problem', 'Step'], r: [['Age', 'Some values missing', 'Median imputation (robust to outliers)'], ['Income ₹10,000–₹20,00,000', 'Missing + huge range + skewed', 'Median imputation, then scaling (Standard or Robust)'], ['City (Delhi / Mumbai / Pune)', 'Nominal category, no order', 'One-hot encoding'], ['Pollution (Low / Medium / High)', 'Ordered category', 'Ordinal encoding Low = 0, Medium = 1, High = 2']] }],
  dg: [{ c: 'Leak-free preprocessing: split first, fit on train only, then transform both.', s: () => FLOW(['Raw data', 'Split train / test', 'Fit imputer + encoder + scaler on TRAIN', ['Transform', 'train and test'], 'Train model', 'Evaluate on test'], 'Preprocessing pipeline without leakage', { per: 3, bw: 150 }) }],
  sv: [{ q: '2026-27 paper Q10 (4 marks): A bank loan dataset has Age (some missing), Income (₹10,000 to ₹20,00,000, some missing), City (Delhi/Mumbai/Pune) and Pollution (Low/Medium/High). Describe the preprocessing pipeline in Python and explain why the scaler must be fitted only on the training set.', a: `<ol><li><b>Import</b> numpy, pandas and sklearn; load with <code>df = pd.read_csv("loan.csv")</code>; separate X and y.</li><li><b>Imputation:</b> Age → median; Income → median (income is skewed and has outliers, so median is safer than mean).</li><li><b>Encoding:</b> City has no order → one-hot (City_Delhi, City_Mumbai, City_Pune). Pollution has an order → ordinal Low = 0, Medium = 1, High = 2.</li><li><b>Split:</b> <code>train_test_split(X, y, test_size=0.2, random_state=42)</code>.</li><li><b>Scaling:</b> Income varies from 10⁴ to 2 × 10⁶ while Age is 20–60, so scale Age and Income with StandardScaler (or RobustScaler for outliers): <code>sc.fit_transform(X_train)</code>, <code>sc.transform(X_test)</code>.</li></ol><pre>from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler, OneHotEncoder, OrdinalEncoder
num = Pipeline([("imp", SimpleImputer(strategy="median")), ("sc", StandardScaler())])
pre = ColumnTransformer([("num", num, ["Age", "Income"]),
    ("city", OneHotEncoder(), ["City"]),
    ("pol", OrdinalEncoder(categories=[["Low","Medium","High"]]), ["Pollution"])])
X_train_p = pre.fit_transform(X_train)   # fit on train only
X_test_p  = pre.transform(X_test)        # reuse train statistics</pre><p><b>Why fit only on train:</b> the test set stands for future unseen data. If the scaler's mean and SD are computed from all data, information about the test set leaks into training (data leakage), the test accuracy becomes over-optimistic, and the model may fail in real use.</p>` }],
  mk: ['Scaling before splitting (leakage).', 'Calling fit_transform on the test set.', 'One-hot encoding an ordered column such as Low/Medium/High, or ordinal-encoding City.', 'Using mean imputation for a skewed column like income.'],
  can: ['List the 6 preprocessing steps in order', 'Explain fit, transform and fit_transform', 'Explain data leakage and why the scaler is fitted on train only', 'Write the sklearn code for imputation, encoding, split and scaling']
});

add({
  id: 'missing', ch: 'c3', co: 'CO2', title: 'Missing values: deletion and imputation (mean, median, mode, KNN)',
  ex: `<p>Missing values (NaN) break most models. Two choices: <b>drop</b> the row/column (only if few values are missing) or <b>impute</b> (fill) them.</p>
<ul><li><b>Mean</b> – when the data is roughly normal (bell-shaped, symmetric).</li><li><b>Median</b> – when the data is <b>skewed</b> or has outliers (median ignores extreme values).</li><li><b>Mode</b> (most frequent) – for categorical columns.</li><li><b>KNN imputation</b> – fill with the average of the k most similar rows.</li></ul>
<p><b>Finding the median:</b> sort the data; if n is odd, median = ((n + 1)/2)-th value; if n is even, median = average of the (n/2)-th and (n/2 + 1)-th values.</p>`,
  defs: [['Missing value (NaN)', 'A cell with no recorded value.'], ['Skewed data', 'Distribution stretched to one side (not symmetric).'], ['Mean imputation', 'Replace NaN with the column average.'], ['Median imputation', 'Replace NaN with the middle value; robust to outliers.'], ['Mode imputation', 'Replace NaN with the most frequent value (categorical).'], ['KNN imputation', 'Replace NaN using values of the k nearest similar rows.']],
  f: ['n odd: median = ((n + 1)/2)-th term', 'n even: median = average of (n/2)-th and (n/2 + 1)-th terms'],
  tb: [{ c: 'Choosing an imputation method', h: ['Data', 'Use'], r: [['Numerical, symmetric (normal)', 'Mean'], ['Numerical, skewed or with outliers', 'Median'], ['Categorical', 'Mode (most frequent)'], ['Rows similar to each other', 'KNN imputer'], ['Very few rows missing', 'Drop rows (dropna)']] }],
  dg: [],
  sv: [{ q: 'Find the median of 21, 16, 25, 32, 46, 12, 18.', a: 'Sorted: 12, 16, 18, 21, 25, 32, 46. n = 7 (odd) → (7 + 1)/2 = 4th term = <b>21</b>.' },
  { q: 'Find the median of 28, 28, 32, 41, 56, 59, 61, 61.', a: 'n = 8 (even) → average of 4th and 5th terms = (41 + 56)/2 = <b>48.5</b>.' }],
  mk: ['Forgetting to sort before taking the median.', 'Using mean on a skewed income column.', 'Imputing a categorical column with the mean.'],
  can: ['State when to use mean, median, mode, KNN', 'Compute the median for odd and even n', 'Write fillna / SimpleImputer code']
});

add({
  id: 'outliers', ch: 'c3', co: 'CO2', title: 'Outliers: IQR method and Z-score',
  ex: `<p>An <b>outlier</b> is a value far away from the rest (a ₹10 lakh salary among ₹20–30k salaries). Outliers pull the mean and the regression line, so we detect them with <b>IQR</b>, <b>Z-score</b> or <b>LOF</b> (Local Outlier Factor).</p>
<p><b>IQR method.</b> Q1 = 25th percentile (median of the lower half), Q2 = median, Q3 = 75th percentile (median of the upper half). IQR = Q3 − Q1. Lower bound = Q1 − 1.5 × IQR, upper bound = Q3 + 1.5 × IQR. Anything outside the bounds is an outlier. The box plot shows exactly this.</p>
<p><b>Z-score.</b> Z = (x − μ)/σ tells how many standard deviations x is from the mean. Usually |Z| &gt; 3 is an outlier (a stricter rule uses 2).</p>`,
  defs: [['Outlier', 'A data point very different from the others.'], ['Quartiles', 'Q1, Q2, Q3 split sorted data into four equal parts.'], ['IQR', 'Inter-quartile range = Q3 − Q1, the spread of the middle 50%.'], ['Z-score', 'Number of standard deviations a value is from the mean.'], ['LOF', 'Local Outlier Factor: flags points in much lower density than their neighbours.']],
  f: ['IQR = Q3 − Q1', 'LB = Q1 − 1.5 × IQR, UB = Q3 + 1.5 × IQR', 'Z = (x − μ)/σ, σ² = Σ(x − μ)²/n', 'Outlier if |Z| > 3 (or > 2 in strict rule)'],
  tb: [],
  dg: [{ c: 'Box plot: whiskers stop at the bounds; dots beyond them are outliers.', s: () => SV(500, 120, L('40,70', '470,70') + [40, 110, 180, 250, 320, 390, 460].map((x, i) => L(`${x},66`, `${x},74`) + T(x, 90, -10 + i * 10, 'middle', 'sm')).join('') + R(150, 35, 110, 30, '') + L('195,35', '195,65') + L('85,50', '150,50') + L('260,50', '355,50') + L('85,40', '85,60') + L('355,40', '355,60') + `<circle cx="440" cy="50" r="4.5" class="fa"/>` + T(150, 28, 'Q1', 'middle', 'sm') + T(195, 28, 'Q2', 'middle', 'sm') + T(260, 28, 'Q3', 'middle', 'sm') + T(85, 28, 'LB', 'middle', 'sm') + T(355, 28, 'UB', 'middle', 'sm') + T(440, 30, 'outlier', 'middle', 'sm acc') + T(205, 112, '← IQR = Q3 − Q1 →', 'middle', 'sm'), 'Box plot showing quartiles, bounds and an outlier') }],
  sv: [{ q: 'Data 6, 8, 11, 15, 18, 21, 32. Find the IQR bounds. Is 32 an outlier?', a: 'Q2 = 15; lower half 6, 8, 11 → Q1 = 8; upper half 18, 21, 32 → Q3 = 21. IQR = 13, 1.5 × 13 = 19.5. LB = 8 − 19.5 = −11.5, UB = 21 + 19.5 = 40.5. 32 &lt; 40.5, so <b>no outlier</b>. (The class notes wrote LB = 3.5, which is wrong.)' },
  { q: 'Data 10, 12, 13, 14, 16, 18, 21, 22 (n = 8). Find Q1, Q3 and the bounds.', a: 'Q2 = (14 + 16)/2 = 15. Lower half 10, 12, 13, 14 → Q1 = 12.5. Upper half 16, 18, 21, 22 → Q3 = 19.5. IQR = 7, 1.5 × 7 = 10.5. LB = 2, UB = 30. No outlier.' },
  { q: 'Z-scores of 16, 21, 17, 12, 9, 31.', a: 'μ = 106/6 = 17.67. Σ(x − μ)² = 2.78 + 11.11 + 0.44 + 32.11 + 75.11 + 177.78 = 299.33. σ² = 299.33/6 = 49.89, σ = 7.06. Z: 16 → −0.24, 21 → 0.47, 17 → −0.09, 12 → −0.80, 9 → −1.23, 31 → 1.89. All within (−3, 3): no outlier.' }],
  mk: ['Including the median in both halves when n is odd.', 'Writing LB = Q1 − IQR (forgetting 1.5).', 'Dropping the minus sign of Z for values below the mean.'],
  can: ['Compute Q1, Q2, Q3 for odd and even n', 'Apply the 1.5 × IQR rule', 'Compute Z-scores and apply the ±3 rule', 'Draw and label a box plot']
});

add({
  id: 'encoding', ch: 'c3', co: 'CO2', title: 'Encoding categorical data: one-hot, label and ordinal',
  ex: `<p>Models need numbers, so text categories are converted.</p>
<p><b>One-hot encoding (OHE):</b> one new 0/1 column per category; 1 where the row has that category. The original column is dropped. Used for <b>nominal</b> inputs (no order: City, Colour, Fruit). Drawbacks: many columns (higher dimension) and many zeros (sparsity). <code>drop_first=True</code> removes one column to avoid the dummy-variable trap in linear models.</p>
<p><b>Label encoding:</b> each category gets an integer 0, 1, 2… (sklearn LabelEncoder, used for the <b>target</b> y). <b>Ordinal encoding:</b> integers that follow a real order, e.g. Low = 0, Medium = 1, High = 2. If you label-encode an unordered input (Blue = 14), the model wrongly thinks Blue is "bigger".</p>`,
  defs: [['Nominal data', 'Categories with no order (City, Colour).'], ['Ordinal data', 'Categories with a natural order (Low < Medium < High).'], ['One-hot encoding', 'One binary column per category.'], ['Label encoding', 'Map each category to an integer (commonly for the target).'], ['Ordinal encoding', 'Map ordered categories to integers that keep the order.'], ['Dummy-variable trap', 'Perfect multicollinearity when all one-hot columns are kept with an intercept.']],
  f: ['k categories → k one-hot columns (k − 1 with drop_first)'],
  tb: [{ c: 'Encoding comparison', h: ['Method', 'Use for', 'Drawback'], r: [['One-hot', 'Nominal input features', 'Sparsity, many columns'], ['Label', 'Target / class labels', 'Implies a false order on inputs'], ['Ordinal', 'Ordered categories', 'Needs the correct order given']] }],
  dg: [],
  sv: [{ q: '2024-25 paper Q2 (4 marks): Apply one-hot encoding in Python to Fruit/Price = (Apple, 5), (Mango, 10), (Apple, 15), (Orange, 10) and show the output.', a: `<pre>import pandas as pd
df = pd.DataFrame({"Fruit": ["Apple", "Mango", "Apple", "Orange"],
                   "Price": [5, 10, 15, 10]})
out = pd.get_dummies(df, columns=["Fruit"], dtype=int)
print(out)</pre><table><thead><tr><th></th><th>Price</th><th>Fruit_Apple</th><th>Fruit_Mango</th><th>Fruit_Orange</th></tr></thead><tbody><tr><td>0</td><td>5</td><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>10</td><td>0</td><td>1</td><td>0</td></tr><tr><td>2</td><td>15</td><td>1</td><td>0</td><td>0</td></tr><tr><td>3</td><td>10</td><td>0</td><td>0</td><td>1</td></tr></tbody></table><p>Columns are created in alphabetical order. With sklearn: <code>OneHotEncoder().fit_transform(df[["Fruit"]]).toarray()</code>. Without <code>dtype=int</code> new pandas versions print True/False.</p>` }],
  mk: ['Keeping the original Fruit column next to the dummies.', 'Label-encoding nominal inputs.', 'Writing the dummy columns in a random order – get_dummies sorts them alphabetically.'],
  can: ['Explain one-hot, label and ordinal encoding with examples', 'Write pd.get_dummies code and its output table', 'State the drawbacks of one-hot encoding']
});

add({
  id: 'scaling', ch: 'c3', co: 'CO2', title: 'Feature scaling: normalisation, standardisation, robust scaling',
  ex: `<p>Features on very different ranges (salary 1,00,000 vs age 20) let the big feature dominate distance-based models (KNN, K-means, SVM) and slow gradient descent. <b>Feature scaling</b> puts them on a similar scale without changing the relationships.</p>
<ul><li><b>Min-max normalisation:</b> x′ = (x − min)/(max − min) → range [0, 1].</li><li><b>Mean normalisation:</b> x′ = (x − mean)/(max − min) → centred near 0.</li><li><b>Max-abs scaling:</b> x′ = x/|max| → range [−1, 1]; good for sparse data.</li><li><b>Standardisation (Z-score):</b> x′ = (x − μ)/σ → mean 0, SD 1.</li><li><b>Robust scaling:</b> x′ = (x − median)/IQR → not affected by outliers.</li></ul>
<p>Trees (decision tree, random forest) do not need scaling because they split on one feature at a time.</p>`,
  defs: [['Feature scaling', 'Bringing numerical features to a comparable range.'], ['Normalisation', 'Rescaling to a fixed range, usually 0 to 1.'], ['Standardisation', 'Rescaling to mean 0 and standard deviation 1.'], ['Robust scaling', 'Scaling with median and IQR to resist outliers.']],
  f: ['Min-max: x′ = (x − x_min)/(x_max − x_min)', 'Mean norm: x′ = (x − x̄)/(x_max − x_min)', 'Max-abs: x′ = x/|x_max|', 'Standardise: z = (x − μ)/σ', 'Robust: x′ = (x − median)/IQR'],
  tb: [{ c: 'Normalisation vs standardisation', h: ['Point', 'Normalisation (min-max)', 'Standardisation'], r: [['Result', 'Range [0, 1]', 'Mean 0, SD 1'], ['Range fixed?', 'Yes', 'No'], ['Outliers', 'Strongly affected', 'Less affected'], ['Use', 'Neural nets, image pixels, bounded data', 'SVM, logistic regression, PCA, GD']] }],
  dg: [],
  sv: [{ q: 'Age = 20, 30, 35, 45, 12, 18. Apply min-max, mean normalisation, max-abs and robust scaling to age 20.', a: 'min = 12, max = 45, range 33, mean = 160/6 = 26.67. Min-max: (20 − 12)/33 = <b>0.24</b>. Mean norm: (20 − 26.67)/33 = <b>−0.20</b>. Max-abs: 20/45 = <b>0.44</b>. Robust: sorted 12, 18, 20, 30, 35, 45 → median 25, Q1 = 18, Q3 = 35, IQR = 17 → (20 − 25)/17 = <b>−0.29</b>.' }],
  mk: ['Dividing by max instead of (max − min) in min-max.', 'Scaling the target in a classification problem.', 'Saying trees need scaling.'],
  can: ['Write all 5 scaling formulas', 'Differentiate normalisation and standardisation', 'Say which models need scaling and which do not']
});

add({
  id: 'feateng', ch: 'c3', co: 'CO2', title: 'Feature engineering',
  ex: `<p><b>Feature engineering</b> means creating, transforming or combining input features so the model can learn the pattern more easily. Good features often matter more than the choice of algorithm.</p>
<ol><li><b>Feature creation</b> – BMI = weight/height², area = length × breadth.</li><li><b>Transformation</b> – log(1 + x) to shrink skewed values; scaling.</li><li><b>Combination / interaction</b> – price × quantity = bill.</li><li><b>Mathematical features</b> – ratios, differences (income/expense).</li><li><b>Aggregation</b> – per-customer total, mean, count.</li><li><b>Date-time extraction</b> – day, month, weekday, hour.</li><li><b>Binning</b> – age → child / adult / senior.</li><li><b>Text features</b> – word counts, bag of words, TF-IDF.</li><li><b>Categorical engineering</b> – encoding.</li><li><b>Domain features</b> – debt-to-income ratio in finance.</li><li><b>Dimensionality reduction</b> – PCA (Module II).</li></ol>`,
  defs: [['Feature engineering', 'Using domain knowledge to build better input features from raw data.'], ['Binning (discretisation)', 'Converting a numerical feature into intervals/groups.'], ['Log transform', 'x′ = log(1 + x); reduces right skew.'], ['Interaction feature', 'A feature made by combining two or more features.']],
  f: ['BMI = weight / height²', 'Log transform: x′ = log(1 + x)'],
  tb: [],
  dg: [],
  sv: [{ q: 'Suggest three engineered features for a food-delivery time model.', a: 'Distance between restaurant and customer (from coordinates), hour of day and weekday (date-time extraction), and orders-in-queue per restaurant (aggregation). Peak-hour flag by binning hour.' }],
  mk: ['Creating features from the target (leakage).', 'Binning too coarsely and losing information.'],
  can: ['List at least 8 feature engineering techniques with examples', 'Explain why log transform helps skewed data']
});

/* ---------- Regression ---------- */
add({
  id: 'linreg', ch: 'c4', co: 'CO2', title: 'Simple linear regression (least squares)',
  ex: `<p><b>Linear regression</b> fits the straight line ŷ = b₀ + b₁x through the data so that the total squared error is as small as possible (<b>ordinary least squares, OLS</b>). b₁ is the <b>slope (weight)</b>: how much y changes when x increases by 1. b₀ is the <b>intercept (bias)</b>: the predicted y when x = 0.</p>
<p><b>Steps for any numerical:</b> (1) find x̄ and ȳ; (2) make a table of (x − x̄), (y − ȳ), their product and (x − x̄)²; (3) b₁ = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)²; (4) b₀ = ȳ − b₁x̄; (5) write the line and predict.</p>
<p>Predicting outside the range of the training x values is <b>extrapolation</b>; it is less reliable because the linear trend may not continue (sales saturate, budgets change). R² close to 1 means a good fit inside the range only.</p>`,
  defs: [['Linear regression', 'Model that predicts y as a straight-line function of x.'], ['Slope / weight (b₁)', 'Change in ŷ for one unit increase in x.'], ['Intercept / bias (b₀)', 'Value of ŷ when x = 0.'], ['Residual', 'y − ŷ, the error of one point.'], ['OLS', 'Ordinary least squares: choose b₀, b₁ minimising Σ(y − ŷ)².'], ['Extrapolation', 'Predicting outside the range of observed x.']],
  f: ['ŷ = b₀ + b₁x', 'b₁ = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)²', 'b₀ = ȳ − b₁x̄', 'r = Sxy / √(Sxx · Syy), R² = r² for simple regression'],
  tb: [{ c: 'Working table for 2026-27 Q11 (x̄ = 7, ȳ = 14)', h: ['x', 'y', 'x − x̄', 'y − ȳ', 'product', '(x − x̄)²'], r: [['2', '5', '−5', '−9', '45', '25'], ['4', '9', '−3', '−5', '15', '9'], ['6', '11', '−1', '−3', '3', '1'], ['8', '17', '1', '3', '3', '1'], ['10', '18', '3', '4', '12', '9'], ['12', '24', '5', '10', '50', '25'], ['Σ = 42', 'Σ = 84', '', '', '<b>128</b>', '<b>70</b>']] }],
  dg: [{ c: 'Least-squares line ŷ = 1.2 + 1.829x through the 2026-27 Q11 data; x = 15 is outside the data (extrapolation).', s: () => PL({ x: [0, 16], y: [0, 32], xt: [0, 2, 4, 6, 8, 10, 12, 14, 16], yt: [0, 8, 16, 24, 32], xl: 'advertising x (₹ thousand)', yl: 'sales y (₹ lakh)', pts: [[2, 5], [4, 9], [6, 11], [8, 17], [10, 18], [12, 24], [15, 28.63, 'fa', 'x = 15 → 28.6']], fn: [{ f: x => 1.2 + 1.8286 * x, c: 'blu' }], seg: [[12, 0, 12, 32, 'grid', 1]], txt: [[13.8, 3, 'extrapolation →']], lab: 'Linear regression fit' }) }],
  sv: [{ q: '2026-27 paper Q11 (4 marks): x = 2, 4, 6, 8, 10, 12 (advertising, ₹ thousand), y = 5, 9, 11, 17, 18, 24 (sales, ₹ lakh). (a) Fit ŷ = b₀ + b₁x. (b) Predict sales for x = 15 and comment on reliability.', a: `<p>x̄ = 42/6 = 7, ȳ = 84/6 = 14. From the table: Σ(x − x̄)(y − ȳ) = 128, Σ(x − x̄)² = 70.</p><p>b₁ = 128/70 = <b>1.829</b>; b₀ = 14 − 1.829 × 7 = 14 − 12.8 = <b>1.2</b>.</p><p><b>ŷ = 1.2 + 1.829x</b></p><p>(b) x = 15: ŷ = 1.2 + 1.829 × 15 = 1.2 + 27.43 = <b>28.63 ₹ lakh</b>.</p><p><b>Reliability:</b> the fit inside the data is very good (r = 0.988, R² = 0.975), but x = 15 lies outside the observed range 2–12, so this is extrapolation. The straight-line trend may not hold (diminishing returns of advertising, market saturation), and only 6 points were used, so treat 28.63 as a rough estimate.</p>` },
  { q: '2024-25 paper Q1 (4 marks): X = 2, 4, 6, 8 and Y = 3, 7, 5, 10. Fit the regression line and predict Y at X = 15.', a: 'x̄ = 5, ȳ = 25/4 = 6.25. x − x̄ = −3, −1, 1, 3; y − ȳ = −3.25, 0.75, −1.25, 3.75. Σ products = 9.75 − 0.75 − 1.25 + 11.25 = 19. Σ(x − x̄)² = 9 + 1 + 1 + 9 = 20. b₁ = 19/20 = <b>0.95</b>, b₀ = 6.25 − 0.95 × 5 = <b>1.5</b>. <b>Y = 1.5 + 0.95X</b>; at X = 15, Y = 1.5 + 14.25 = <b>15.75</b>.' },
  { q: 'Area x = 15, 18, 25, 30, 32 and price y = 25, 29, 35, 41, 43. Fit the line and predict price at x = 17.', a: 'x̄ = 24, ȳ = 34.6. Σ(x − x̄)(y − ȳ) = 86.4 + 33.6 + 0.4 + 38.4 + 67.2 = 226; Σ(x − x̄)² = 81 + 36 + 1 + 36 + 64 = 218. w = 226/218 = 1.037, b = 34.6 − 1.037 × 24 = 9.72. ŷ = 9.72 + 1.037x; at x = 17, ŷ ≈ <b>27.35</b>. (Rounding w to 1.03 gives b = 9.88 and ŷ = 27.39; both are accepted.)' }],
  mk: ['Swapping x and y in the slope formula.', 'Dividing by Σ(y − ȳ)² instead of Σ(x − x̄)².', 'Not commenting on extrapolation when asked about reliability.', 'Rounding b₁ too early – keep 3–4 decimals until the end.'],
  can: ['Write b₁ and b₀ formulas from memory', 'Fill the 6-column working table quickly', 'Predict a value and comment on extrapolation', 'Explain slope and intercept in words']
});

add({
  id: 'mlr', ch: 'c4', co: 'CO2', title: 'Multiple linear regression and the normal equation',
  ex: `<p>With several inputs the model is ŷ = b + w₁x₁ + w₂x₂ + … + wₙxₙ. In matrix form y = Xβ, where X has a first column of 1s (for the bias) and β = [b, w₁, w₂, …]ᵀ.</p>
<p>The least-squares solution is the <b>normal equation</b> β = (XᵀX)⁻¹Xᵀy. In a numerical you build XᵀX and Xᵀy, write the simultaneous equations and solve them.</p>
<p>Each weight wᵢ means: the change in ŷ when xᵢ rises by 1 while all other features stay constant.</p>`,
  defs: [['Multiple linear regression', 'Linear regression with two or more input features.'], ['Design matrix X', 'Matrix of inputs with a leading column of ones.'], ['Normal equation', 'Closed-form OLS solution β = (XᵀX)⁻¹Xᵀy.'], ['Multicollinearity', 'Input features strongly correlated with each other, making weights unstable.']],
  f: ['ŷ = b + w₁x₁ + … + wₙxₙ', 'β = (XᵀX)⁻¹Xᵀy', '(XᵀX)β = Xᵀy'],
  tb: [],
  dg: [],
  sv: [{ q: 'CGPA x₁ = 8, 7, 6, 5; experience x₂ = 2, 1, 5, 3; salary y = 15, 11, 18, 16. Fit the model.', a: `<p>XᵀX = [[4, 26, 11], [26, 174, 68], [11, 68, 39]], Xᵀy = [60, 385, 179] (4 rows; Σx₁ = 26; Σx₂ = 11; Σx₁² = 174; Σx₁x₂ = 68; Σx₂² = 39; Σy = 60; Σx₁y = 385; Σx₂y = 179).</p><p>Equations: 4b + 26w₁ + 11w₂ = 60; 26b + 174w₁ + 68w₂ = 385; 11b + 68w₁ + 39w₂ = 179.</p><p>Solving: b = 28/3 = 9.33, w₁ = 1/6 = 0.167, w₂ = 5/3 = 1.667. <b>ŷ = 9.33 + 0.167x₁ + 1.667x₂</b>. Predictions: 14.00, 12.17, 18.67, 15.17 (errors 1.00, −1.17, −0.67, 0.83).</p>` }],
  mk: ['Forgetting the column of ones in X.', 'Computing XXᵀ instead of XᵀX.'],
  can: ['Write the multiple regression equation', 'Write and use the normal equation', 'Build XᵀX and Xᵀy for a small dataset']
});

add({
  id: 'regmetrics', ch: 'c4', co: 'CO3', title: 'Regression metrics: MSE, MAE, RMSE, R²',
  ex: `<p>A <b>loss function</b> measures the error on one point, e.g. (y − ŷ)². A <b>cost function</b> J combines the loss over all training points (usually the mean).</p>
<ul><li><b>MSE</b> = (1/n)Σ(y − ŷ)² – smooth and differentiable (good for gradient descent), punishes big errors, sensitive to outliers.</li><li><b>MAE</b> = (1/n)Σ|y − ŷ| – robust to outliers, every unit error counts equally, not differentiable at 0.</li><li><b>RMSE</b> = √MSE – in the same unit as y.</li><li><b>R²</b> = 1 − SS_res/SS_tot – fraction of the variance of y explained compared with always predicting the mean. 1 = perfect, 0 = no better than the mean. R² never decreases when you add features, so a high R² is not proof of a good model.</li></ul>`,
  defs: [['Loss function', 'Error for a single prediction.'], ['Cost function', 'Average (or total) loss over the training set, J(w, b).'], ['MSE', 'Mean of squared errors.'], ['MAE', 'Mean of absolute errors.'], ['RMSE', 'Square root of MSE; same unit as the target.'], ['R² (coefficient of determination)', 'Proportion of variance in y explained by the model.']],
  f: ['MSE = (1/n)Σ(yᵢ − ŷᵢ)²', 'MAE = (1/n)Σ|yᵢ − ŷᵢ|', 'RMSE = √MSE', 'R² = 1 − SS_res/SS_tot, SS_res = Σ(y − ŷ)², SS_tot = Σ(y − ȳ)²'],
  tb: [{ c: 'When to use which', h: ['Metric', 'Advantage', 'Disadvantage'], r: [['MSE', 'Differentiable, punishes large errors', 'Sensitive to outliers, squared unit'], ['MAE', 'Robust to outliers, easy to read', 'Not differentiable at 0'], ['RMSE', 'Same unit as y', 'Still outlier-sensitive'], ['R²', 'Unit-free, compares with baseline', 'Rises with extra features; hides error size']] }],
  dg: [],
  sv: [{ q: 'y = 5, 7, 9, 2 and ŷ = 5.6, 8, 9.1, 3.1. Find MSE, MAE and RMSE.', a: 'Errors: −0.6, −1, −0.1, −1.1. Squares: 0.36, 1, 0.01, 1.21 → MSE = 2.58/4 = <b>0.645</b>. MAE = (0.6 + 1 + 0.1 + 1.1)/4 = <b>0.70</b>. RMSE = √0.645 = <b>0.803</b>.' }],
  mk: ['Forgetting to divide by n.', 'Saying a high R² always means a good model.', 'Mixing up loss (one point) and cost (all points).'],
  can: ['Write MSE, MAE, RMSE and R² formulas', 'Compute MSE/MAE/RMSE from a table', 'Compare MSE and MAE for outliers']
});

add({
  id: 'gd', ch: 'c4', co: 'CO2', title: 'Gradient descent',
  ex: `<p><b>Gradient descent</b> finds the weights that minimise the cost. Picture walking down a hill in fog: feel the slope (gradient) under your feet and step the opposite way. Repeat until the ground is flat (gradient ≈ 0).</p>
<p>Update rule: w ← w − α ∂J/∂w and b ← b − α ∂J/∂b. α is the <b>learning rate</b> (step size). Too large → overshoots and may diverge; too small → very slow. One pass over all data is an <b>epoch</b>.</p>
<p>For linear regression with hypothesis h<sub>θ</sub>(x) = θ₀ + θ₁x and cost J = (1/2m)Σ(h − y)², the gradients are ∂J/∂θ₀ = (1/m)Σ(h − y) and ∂J/∂θ₁ = (1/m)Σ(h − y)x. Both θ are updated <b>simultaneously</b>.</p>
<p>Variants: <b>batch</b> GD (all rows per step), <b>stochastic</b> GD (one row per step, noisy but fast), <b>mini-batch</b> GD (small groups; used in practice). Scale features first so GD converges faster.</p>`,
  defs: [['Gradient', 'Vector of partial derivatives; points in the direction of steepest increase.'], ['Learning rate α', 'Step size of each update.'], ['Epoch', 'One full pass over the training data.'], ['Convergence', 'When updates stop changing the cost (gradient ≈ 0).'], ['Batch / stochastic / mini-batch GD', 'Use all rows / one row / a small batch per update.']],
  f: ['w ← w − α · ∂J/∂w, b ← b − α · ∂J/∂b', 'h(x) = θ₀ + θ₁x, J(θ) = (1/2m)Σ(h(xᵢ) − yᵢ)²', '∂J/∂θ₀ = (1/m)Σ(h(xᵢ) − yᵢ)', '∂J/∂θ₁ = (1/m)Σ(h(xᵢ) − yᵢ)xᵢ', 'For J = (1/n)Σ(ŷ − y)²: ∂J/∂w = (2/n)Xᵀ(ŷ − y), ∂J/∂b = (2/n)Σ(ŷ − y)'],
  tb: [{ c: 'MSE for different b (x = 2…10, y = 5, 8, 12, 16, 20, w = 1)', h: ['b', '−3', '−2', '−1', '0', '1', '2', '3', '6.2'], r: [['MSE', '91.2', '73.8', '58.4', '45', '33.6', '24.2', '16.8', '6.56 (min)']] }],
  dg: [{ c: 'Cost J(b) = b² − 12.4b + 45 is a bowl. Steps move downhill to the minimum at b = 6.2.', s: () => PL({ x: [-4, 12], y: [0, 100], xt: [-4, 0, 4, 6.2, 8, 12], yt: [0, 25, 50, 75, 100], xl: 'bias b', yl: 'MSE J(b)', fn: [{ f: b => b * b - 12.4 * b + 45, c: 'blu' }], pts: [[-3, 91.2, 'fa'], [0, 45, 'fa'], [3, 16.8, 'fa'], [5, 8, 'fa'], [6.2, 6.56, 'f', 'minimum']], seg: [[-3, 91.2, 0, 45, 'acc', 1], [0, 45, 3, 16.8, 'acc', 1], [3, 16.8, 5, 8, 'acc', 1]], lab: 'Gradient descent on a cost curve' }) }],
  sv: [{ q: '2024-25 paper Q7 (3 marks): Write the hypothesis, cost function and gradient-descent update equations for linear regression.', a: `<p>Hypothesis: h<sub>θ</sub>(x) = θ₀ + θ₁x.</p><p>Cost: J(θ₀, θ₁) = (1/2m) Σᵢ (h<sub>θ</sub>(xᵢ) − yᵢ)².</p><p>Gradients: ∂J/∂θ₀ = (1/m)Σ(h(xᵢ) − yᵢ); ∂J/∂θ₁ = (1/m)Σ(h(xᵢ) − yᵢ)xᵢ.</p><p>Repeat until convergence (simultaneous update):<br>θ₀ := θ₀ − α(1/m)Σ(h(xᵢ) − yᵢ)<br>θ₁ := θ₁ − α(1/m)Σ(h(xᵢ) − yᵢ)xᵢ</p><p>α = learning rate; m = number of examples. The ½ is only there so the 2 from differentiating the square cancels.</p>` },
  { q: 'x = 2, 4, 6, 8, 10; y = 5, 8, 12, 16, 20; w fixed at 1. Find the best b and do one GD step from b = −3 with α = 0.01.', a: 'y − x = 3, 4, 6, 8, 10. MSE(b) = (1/5)Σ(3 − b)² … = b² − 12.4b + 45. dMSE/db = 2b − 12.4 = 0 → <b>b = 6.2</b>, MSE = 6.56. At b = −3 the gradient is −18.4, so b_new = −3 − 0.01(−18.4) = <b>−2.816</b>. Next gradient 2(−2.816) − 12.4 = −18.03 → b = −2.636, and so on toward 6.2. (The class notes graph showed the minimum near 3; that is wrong.)' }],
  mk: ['Adding the gradient instead of subtracting it.', 'Updating θ₀ and then using the new θ₀ to compute θ₁’s gradient (must be simultaneous).', 'Choosing a huge learning rate and getting divergence.'],
  can: ['Write h, J and both gradient formulas', 'Do one or two update steps by hand', 'Explain the effect of the learning rate', 'Name batch, stochastic and mini-batch GD']
});

add({
  id: 'polyreg', ch: 'c4', co: 'CO2', title: 'Non-linear (polynomial) regression',
  ex: `<p>When the data curves, a straight line underfits. <b>Polynomial regression</b> adds powers of x as extra features and still fits a linear model in those features: degree 2 gives ŷ = b + w₁x + w₂x² (U shape), degree 3 adds x³ (S shape).</p>
<p>With two inputs, degree 2 adds x₁², x₂² and the interaction x₁x₂: ŷ = b + w₁x₁ + w₂x₂ + w₃x₁² + w₄x₂² + w₅x₁x₂.</p>
<p>Problems: too high a degree <b>overfits</b> (follows noise); too low <b>underfits</b>; choosing the degree is hard (use cross-validation); x, x², x³ are correlated (<b>multicollinearity</b>), so weights are hard to interpret. In sklearn: <code>PolynomialFeatures(degree=2)</code> then <code>LinearRegression()</code>.</p>`,
  defs: [['Polynomial regression', 'Linear regression on powers (and products) of the input features.'], ['Degree', 'Highest power used in the polynomial.'], ['Multicollinearity', 'Strong correlation among input features (x, x², x³).']],
  f: ['Degree 2: ŷ = b + w₁x + w₂x²', 'Degree 3: ŷ = b + w₁x + w₂x² + w₃x³'],
  tb: [{ c: 'Linear vs degree-2 fit on x = 1…5, y = 3, 5, 10, 17, 26', h: ['Model', 'Equation', 'MSE'], r: [['Linear', 'ŷ = 5.8x − 5.2', '3.68'], ['Polynomial (2)', 'ŷ = 2.8 − 1.057x + 1.143x²', '0.023']] }],
  dg: [{ c: 'Curved data: the straight line (dashed) misses it; the degree-2 curve fits.', s: () => PL({ x: [0, 6], y: [0, 30], xt: [0, 1, 2, 3, 4, 5, 6], yt: [0, 10, 20, 30], xl: 'x', yl: 'y', pts: [[1, 3], [2, 5], [3, 10], [4, 17], [5, 26]], fn: [{ f: x => 5.8 * x - 5.2, d: 1, lab: 'linear', at: 5.4, an: 'end' }, { f: x => 2.8 - 1.057 * x + 1.143 * x * x, c: 'blu', lab: 'degree 2', at: 4.4, an: 'end' }], lab: 'Linear vs polynomial regression' }) }],
  sv: [{ q: 'x = 1, 2, 3, 4, 5 and y = 3, 5, 10, 17, 26. Compare linear and degree-2 regression by MSE.', a: 'Linear: x̄ = 3, ȳ = 12.2, Σ(x − x̄)(y − ȳ) = 58, Σ(x − x̄)² = 10 → w = 5.8, b = −5.2. Predictions 0.6, 6.4, 12.2, 18.0, 23.8 → squared errors 5.76, 1.96, 4.84, 1.00, 4.84 → MSE = 18.4/5 = <b>3.68</b>. Degree 2 (normal equation with columns 1, x, x²): b = 2.8, w₁ = −1.057, w₂ = 1.143 → predictions 2.886, 5.257, 9.914, 16.857, 26.086 → MSE = <b>0.023</b>. The curve fits far better because the data is quadratic.' }],
  mk: ['Calling polynomial regression a non-linear model in its weights – it is linear in the weights.', 'Picking the highest degree because training error is smallest.'],
  can: ['Write degree-2 and degree-3 equations', 'Explain over/underfitting with polynomial degree', 'State the multicollinearity problem']
});

add({
  id: 'projects', ch: 'c4', co: 'CO2', title: 'Projects: Boston Housing and diabetes estimation with gradient descent',
  ex: `<p><b>Boston Housing</b> (506 houses, 13 features, target MEDV = median price in $1000s) is a regression problem. Key features: RM (rooms, strong positive effect), LSTAT (% lower-status population, strong negative), CRIM, PTRATIO, NOX, CHAS. Typical test R² for linear regression ≈ 0.65–0.75. <code>load_boston</code> was removed from sklearn 1.2 because one feature was race-based, so the data is loaded from CSV. Polynomial features on LSTAT capture its curved relation; Ridge/Lasso control overfitting.</p>
<p><b>Diabetes estimation</b> (sklearn <code>load_diabetes</code>: 442 patients, 10 standardised features – age, sex, BMI, BP, s1–s6; target = disease progression after one year, about 25–346). We train ŷ = Xw + b with our own batch gradient descent: initialise w = 0, b = 0; each epoch compute predictions, error, cost = mean(error²), dw = (2/n)Xᵀ·error, db = (2/n)Σerror, then w −= α·dw, b −= α·db. Plot cost vs epoch – it should fall and flatten. Evaluate test MSE and R² and compare with sklearn's LinearRegression (they should be close).</p>`,
  defs: [['MEDV', 'Boston target: median value of owner-occupied homes ($1000s).'], ['RM / LSTAT', 'Average rooms per house / % lower-status population.'], ['Disease progression', 'Diabetes dataset target: quantitative measure one year after baseline.']],
  f: ['ŷ = Xw + b, J = (1/n)Σ(ŷ − y)²', 'dw = (2/n)Xᵀ(ŷ − y), db = (2/n)Σ(ŷ − y)'],
  tb: [],
  dg: [{ c: 'Cost should fall quickly and flatten as epochs increase (good learning rate).', s: () => PL({ x: [0, 1000], y: [0, 30000], xt: [0, 250, 500, 750, 1000], yt: [0, 10000, 20000, 30000], xl: 'epoch', yl: 'training MSE', fn: [{ f: e => 2900 + 26000 * Math.exp(-e / 60), c: 'blu' }], lab: 'Cost vs epochs for gradient descent' }) }],
  sv: [{ q: 'Write the core gradient-descent loop for the diabetes project.', a: `<pre>X, y = load_diabetes(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42)
sc = StandardScaler(); X_tr = sc.fit_transform(X_tr); X_te = sc.transform(X_te)
n, d = X_tr.shape; w = np.zeros(d); b = 0.0; alpha = 0.1
for epoch in range(1000):
    err = X_tr @ w + b - y_tr
    w -= alpha * (2/n) * (X_tr.T @ err)
    b -= alpha * (2/n) * err.sum()
y_hat = X_te @ w + b
print(mean_squared_error(y_te, y_hat), r2_score(y_te, y_hat))</pre>` }],
  mk: ['Not scaling features before gradient descent.', 'Using load_boston in new sklearn versions.'],
  can: ['Describe the Boston dataset and its target', 'Write the diabetes GD loop', 'Explain what the cost-vs-epoch graph should look like']
});

/* ---------- Validation ---------- */
add({
  id: 'biasvar', ch: 'c5', co: 'CO3', title: 'Bias, variance, overfitting and underfitting',
  ex: `<p><b>Bias</b> is error from wrong, too-simple assumptions – the model cannot capture the real pattern (a straight line on curved data). <b>Variance</b> is how much the model changes when the training data changes – a very flexible model memorises noise.</p>
<p><b>Underfitting</b> = high bias, low variance: bad on training and test data. <b>Overfitting</b> = low bias, high variance: excellent on training, poor on test (e.g. 98% train vs 71% test). <b>Best fit</b> = low bias and low variance.</p>
<p><b>Bias-variance trade-off:</b> making the model more complex lowers bias but raises variance. Expected test error = bias² + variance + irreducible noise; the best complexity is at the bottom of the total-error curve.</p>
<p>Fix overfitting: more data, simpler model, regularisation (L1/L2), cross-validation, pruning, dropout, ensembles (bagging). Fix underfitting: more features, more complex model, less regularisation, train longer.</p>`,
  defs: [['Bias', 'Error from overly simple assumptions; systematic miss of the true pattern.'], ['Variance', 'Sensitivity of the model to the particular training set.'], ['Overfitting', 'Model fits training noise: low training error, high test error.'], ['Underfitting', 'Model too simple: high training and test error.'], ['Bias-variance trade-off', 'Lowering one usually raises the other; aim for minimum total error.']],
  f: ['Expected error = Bias² + Variance + Irreducible error'],
  tb: [{ c: 'Overfit vs underfit vs best fit', h: ['Point', 'Underfitting', 'Best fit', 'Overfitting'], r: [['Bias / variance', 'High / low', 'Low / low', 'Low / high'], ['Training error', 'High', 'Low', 'Very low'], ['Test error', 'High', 'Low', 'High'], ['Example', 'Line on curved data', 'Smooth curve', 'Zig-zag high-degree polynomial']] }],
  dg: [{ c: 'Bias² falls and variance rises with complexity; total error is U-shaped. Draw this for any trade-off question.', s: () => PL({ x: [0, 10], y: [0, 10], xl: 'model complexity →', yl: 'error', fn: [{ f: x => 8 * Math.exp(-x / 2.2) + 0.3, c: 'acc', lab: 'bias²', at: 1.4 }, { f: x => 0.25 * Math.exp(x / 3.1), c: 'blu', lab: 'variance', at: 9.9, an: 'end' }, { f: x => 8 * Math.exp(-x / 2.2) + 0.3 + 0.25 * Math.exp(x / 3.1) + 0.6, lab: 'total error', at: 6.6 }], seg: [[4.6, 0, 4.6, 10, 'grid', 1]], txt: [[1.6, 9.4, 'underfit'], [4.6, 9.4, 'best'], [8.4, 9.4, 'overfit']], lab: 'Bias-variance trade-off' }) }],
  sv: [{ q: '2026-27 paper Q2 (3 marks): A model gets 98% training accuracy but 71% test accuracy. Diagnose the problem and explain how k-fold cross-validation helps.', a: `<p><b>Diagnosis:</b> a large gap between training (98%) and test (71%) accuracy means <b>overfitting</b> – low bias, <b>high variance</b>. The model memorised noise in the training data.</p><p><b>How k-fold CV helps:</b> split the training data into k folds; train on k − 1 and validate on the remaining fold, k times, and average the scores. This gives a reliable estimate of unseen-data performance (not one lucky split), shows the variance across folds, and lets us choose hyperparameters (tree depth, polynomial degree, λ, k in KNN) that maximise validation score instead of training score. Combined with regularisation or a simpler model, it reduces overfitting.</p>` },
  { q: '2024-25 paper Q10 (3 marks): Explain the bias-variance trade-off with a healthcare example.', a: '<p>A disease-prediction model that only uses age (too simple) has <b>high bias</b>: it misses real risk factors and underfits – poor on both training and new patients. A very deep tree using hundreds of lab values memorises the training hospital’s patients (<b>high variance</b>): 100% training accuracy but wrong predictions at another hospital. Increasing complexity lowers bias but raises variance. The goal is the middle: enough features (age, BMI, BP, glucose) with regularisation / pruning and cross-validation so that total error = bias² + variance + noise is lowest. Draw the U-shaped total-error curve.</p>' }],
  mk: ['Saying overfitting = high bias.', 'Judging a model only by training accuracy.', 'Thinking more data fixes underfitting.'],
  can: ['Define bias and variance in simple words', 'Draw the bias-variance curve', 'Diagnose over/underfitting from train/test scores', 'List 4 cures for overfitting']
});

add({
  id: 'regularization', ch: 'c5', co: 'CO3', title: 'Regularisation: Ridge (L2) and Lasso (L1)',
  ex: `<p>Overfitting models often have very large weights. <b>Regularisation</b> adds a penalty on the size of the weights to the loss, so the model keeps weights small and smooth.</p>
<p>Total loss = original loss + (λ/2n)·R(w). <b>λ (lambda)</b> controls the strength: λ = 0 means no regularisation; very large λ makes the model too simple (underfit). In sklearn it is called <code>alpha</code>.</p>
<p><b>Lasso (L1)</b>: R(w) = Σ|wⱼ|. It can push unimportant weights to exactly 0 → automatic feature selection. <b>Ridge (L2)</b>: R(w) = Σwⱼ². It shrinks all weights toward 0 but not exactly 0. Ridge update: w_new = (1 − αλ)w_old − α∂L/∂w – the weight shrinks every step, so L2 is also called <b>weight decay</b>. Elastic Net mixes L1 and L2.</p>`,
  defs: [['Regularisation', 'Adding a penalty on model complexity (weight size) to reduce overfitting.'], ['λ (regularisation strength)', 'Hyperparameter weighting the penalty term.'], ['Lasso (L1)', 'Penalty Σ|w|; produces sparse weights (some exactly zero).'], ['Ridge (L2)', 'Penalty Σw²; shrinks weights smoothly.'], ['Weight decay', 'Ridge effect: each update multiplies w by (1 − αλ).']],
  f: ['L1: L′ = L + (λ/2n)Σ|wⱼ|', 'L2: L′ = L + (λ/2n)Σwⱼ²', 'Ridge update: w = (1 − αλ)w − α ∂L/∂w'],
  tb: [{ c: 'Lasso vs Ridge', h: ['Point', 'Lasso (L1)', 'Ridge (L2)'], r: [['Penalty', 'λΣ|w|', 'λΣw²'], ['Effect on weights', 'Some become exactly 0', 'All shrink, none exactly 0'], ['Feature selection', 'Yes', 'No'], ['Correlated features', 'Picks one, drops others', 'Shares weight among them'], ['sklearn', 'Lasso(alpha=…)', 'Ridge(alpha=…)']] }],
  dg: [],
  sv: [{ q: 'Derive the Ridge weight update.', a: 'L′ = L + (λ/2n)Σw². ∂L′/∂w = ∂L/∂w + (λ/n)w (written as λw after absorbing constants). Update: w_new = w_old − α[∂L/∂w + λw_old] = <b>(1 − αλ)w_old − α∂L/∂w</b>. The factor (1 − αλ) shrinks the weight each step.' }],
  mk: ['Saying Ridge does feature selection.', 'Regularising the bias term in hand derivations.', 'Choosing λ on the test set instead of by cross-validation.'],
  can: ['Write L1 and L2 loss formulas', 'Compare Lasso and Ridge in a table', 'Derive the Ridge update rule', 'Explain the effect of λ']
});

add({
  id: 'cv', ch: 'c5', co: 'CO3', title: 'Cross-validation, true error and sample error',
  ex: `<p>A single train/test split can be lucky or unlucky. <b>Cross-validation (CV)</b> trains and validates several times on different parts of the data so every sample is used for validation once.</p>
<ul><li><b>K-fold CV:</b> split into K equal folds; K iterations, each using one fold for validation and K − 1 for training; CV score = average. E.g. 100 samples, K = 5 → folds of 20.</li><li><b>Stratified K-fold:</b> each fold keeps the class ratio of the full data (essential for imbalanced classes).</li><li><b>Leave-one-out (LOOCV):</b> K = n; one sample validates each time. Uses almost all data, but expensive.</li><li><b>Leave-p-out:</b> every combination of p samples is a validation set: ⁿCₚ iterations (n = 10, p = 2 → 45).</li></ul>
<p><b>Roles of CV:</b> estimate generalisation error reliably, detect overfitting, tune hyperparameters (GridSearchCV), compare models fairly, use small datasets fully.</p>
<p><b>True error</b> is the expected error over the whole population (all possible future data) – it cannot be computed exactly. <b>Sample error</b> is the error measured on a finite sample (our test set) – an estimate of the true error. CV gives a better estimate of the true error than one split.</p>`,
  defs: [['Cross-validation', 'Repeated training/validation on different data splits to estimate performance.'], ['K-fold', 'Data split into K folds; each fold validates once.'], ['Stratified K-fold', 'K-fold that keeps class proportions in each fold.'], ['LOOCV', 'Leave-one-out: n folds of size 1.'], ['True error', 'Expected error on the whole data distribution (generalisation error).'], ['Sample error', 'Error measured on a given finite sample (empirical error).'], ['GridSearchCV', 'Tries every hyperparameter combination using CV and picks the best.']],
  f: ['CV score = (Σ score of each fold)/K', 'Leave-p-out iterations = ⁿCₚ = n!/(p!(n − p)!)'],
  tb: [{ c: 'True error vs sample error', h: ['Point', 'True error', 'Sample error'], r: [['Measured on', 'Entire population / distribution', 'A finite sample (test set)'], ['Computable?', 'No, only estimated', 'Yes'], ['Other names', 'Generalisation / expected error', 'Empirical error / risk']] }],
  dg: [{ c: '5-fold cross-validation: the shaded fold is the validation fold in each iteration.', s: () => { let s = ''; for (let r = 0; r < 5; r++) { s += T(60, 32 + r * 34, 'Iter ' + (r + 1), 'end', 'sm'); for (let c = 0; c < 5; c++) s += `<rect x="${70 + c * 72}" y="${16 + r * 34}" width="68" height="26" rx="3" class="${c == r ? 'shade g1' : 'cell'}"/>` + T(104 + c * 72, 33 + r * 34, c == r ? 'validate' : 'train', 'middle', 'sm'); s += T(440, 33 + r * 34, 'score ' + (r + 1), 'start', 'sm'); } return SV(520, 190, s + T(260, 186, 'CV score = average of the 5 scores', 'middle', 'sm'), 'Five-fold cross-validation'); } }],
  sv: [{ q: '2024-25 paper Q3 (4 marks): Explain the role of cross-validation in machine learning.', a: '<p>Cross-validation evaluates a model on several different train/validation splits instead of one. In K-fold CV the data is split into K folds; the model is trained K times, each time validated on a different fold, and the K scores are averaged (draw the 5-fold diagram).</p><p><b>Roles:</b> (1) reliable estimate of performance on unseen data (true error); (2) detects overfitting – large gap between training and CV score; (3) hyperparameter tuning (k in KNN, depth, λ) with GridSearchCV; (4) fair model comparison; (5) uses small datasets fully since every sample is validated once. Variants: stratified K-fold for imbalanced data, LOOCV, leave-p-out.</p>' },
  { q: 'How many iterations does leave-p-out need for n = 10, p = 2?', a: '¹⁰C₂ = 10!/(2! · 8!) = 45 iterations.' }],
  mk: ['Tuning hyperparameters on the test set.', 'Using plain K-fold on heavily imbalanced data.', 'Saying true error can be computed exactly.'],
  can: ['Explain K-fold with a diagram', 'Explain stratified, LOOCV and leave-p-out', 'Differentiate true and sample error', 'List 4 roles of CV']
});

add({
  id: 'logreg', ch: 'c5', co: 'CO3', title: 'Logistic regression',
  ex: `<p>Despite the name, <b>logistic regression</b> is a <b>classification</b> algorithm (best for two classes). It first computes z = wx + b like linear regression, then squashes it with the <b>sigmoid</b> σ(z) = 1/(1 + e⁻ᶻ) into a probability between 0 and 1 (S-shaped curve). If σ(z) ≥ 0.5 predict class 1, else class 0. The point where z = 0 is the <b>decision boundary</b>.</p>
<p>It is trained by minimising <b>log loss (binary cross-entropy)</b>: L = −y log ŷ − (1 − y) log(1 − ŷ). Confident wrong predictions get a huge loss. Example: tumour size → benign (0) / malignant (1); heart-disease prediction in the lab.</p>`,
  defs: [['Logistic regression', 'Linear model + sigmoid that outputs a class probability.'], ['Sigmoid', 'σ(z) = 1/(1 + e⁻ᶻ), maps any real z to (0, 1).'], ['Threshold', 'Cut-off probability (usually 0.5) to assign the class.'], ['Log loss', 'Binary cross-entropy loss used to train logistic regression.']],
  f: ['z = wx + b', 'σ(z) = 1/(1 + e⁻ᶻ)', 'LogLoss = −y log ŷ − (1 − y) log(1 − ŷ)'],
  tb: [{ c: 'Linear vs logistic regression', h: ['Point', 'Linear regression', 'Logistic regression'], r: [['Task', 'Regression (number)', 'Classification (class)'], ['Output', 'Any real value', 'Probability 0–1'], ['Function', 'ŷ = wx + b', 'ŷ = σ(wx + b)'], ['Loss', 'MSE', 'Log loss'], ['Curve', 'Straight line', 'S-shaped sigmoid']] }],
  dg: [{ c: 'Sigmoid curve with the 0.5 threshold: z ≥ 0 → class 1.', s: () => PL({ x: [-6, 6], y: [0, 1], xt: [-6, -4, -2, 0, 2, 4, 6], yt: [0, 0.5, 1], gy: [0.5], xl: 'z = wx + b', yl: 'σ(z) = P(class 1)', fn: [{ f: z => 1 / (1 + Math.exp(-z)), c: 'blu' }], pts: [[0, 0.5, 'fa', '0.5 threshold'], [2, 0.881, 'f', 'z = 2 → 0.88']], lab: 'Sigmoid function' }) }],
  sv: [{ q: 'For z = 2 compute σ(z). If the true label is 1, find the log loss.', a: 'σ(2) = 1/(1 + e⁻²) = 1/(1 + 0.135) = <b>0.881</b> → class 1. Log loss = −ln(0.881) = <b>0.127</b> (small, because the prediction is confident and correct).' }],
  mk: ['Calling logistic regression a regression algorithm.', 'Using MSE as its loss.', 'Writing σ(z) = 1/(1 + eᶻ) (sign missing).'],
  can: ['Write the sigmoid and log-loss formulas', 'Draw the sigmoid with threshold', 'Compute σ(z) and the predicted class', 'Compare linear and logistic regression']
});

add({
  id: 'clfmetrics', ch: 'c5', co: 'CO3', title: 'Classification metrics: confusion matrix, accuracy, precision, recall, F1',
  ex: `<p>The <b>confusion matrix</b> compares actual and predicted classes. <b>TP</b>: actual positive, predicted positive. <b>TN</b>: actual negative, predicted negative. <b>FP</b>: actual negative but predicted positive (false alarm, Type I error). <b>FN</b>: actual positive but predicted negative (missed case, Type II error). Trick: the second word is what the model said; the first word says whether it was right.</p>
<ul><li><b>Accuracy</b> = (TP + TN)/total – overall correctness; misleading on imbalanced data.</li><li><b>Precision</b> = TP/(TP + FP) – when the model says positive, how often it is right. Important when false alarms are costly (spam filter deleting real mail).</li><li><b>Recall (sensitivity)</b> = TP/(TP + FN) – of all real positives, how many were caught. Important when missing a positive is costly (disease, fraud).</li><li><b>F1</b> = 2PR/(P + R) – harmonic mean of precision and recall.</li><li><b>Specificity</b> = TN/(TN + FP).</li></ul>
<p>Why accuracy can mislead: 1000 patients, 10 sick. A model that always says "healthy" gets 99% accuracy but recall 0.</p>`,
  defs: [['Confusion matrix', 'Table of actual vs predicted classes (TP, FP, FN, TN).'], ['False positive (Type I)', 'Negative case predicted positive.'], ['False negative (Type II)', 'Positive case predicted negative.'], ['Precision', 'TP/(TP + FP).'], ['Recall / sensitivity', 'TP/(TP + FN).'], ['F1-score', 'Harmonic mean of precision and recall.'], ['Specificity', 'TN/(TN + FP), true negative rate.']],
  f: ['Accuracy = (TP + TN)/(TP + TN + FP + FN)', 'Precision = TP/(TP + FP)', 'Recall = TP/(TP + FN)', 'F1 = 2 · P · R/(P + R)', 'Specificity = TN/(TN + FP)'],
  tb: [{ c: 'Confusion matrix layout (positive = spam)', h: ['', 'Predicted positive', 'Predicted negative'], r: [['<b>Actual positive</b>', 'TP', 'FN (Type II)'], ['<b>Actual negative</b>', 'FP (Type I)', 'TN']] },
  { c: '2026-27 Q7: email by email (S = spam, N = not spam)', h: ['Email', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], r: [['Actual', 'S', 'S', 'S', 'N', 'S', 'N', 'S', 'N', 'N', 'S', 'N', 'N'], ['Predicted', 'S', 'S', 'N', 'N', 'S', 'S', 'S', 'N', 'N', 'S', 'N', 'S'], ['Result', 'TP', 'TP', 'FN', 'TN', 'TP', 'FP', 'TP', 'TN', 'TN', 'TP', 'TN', 'FP']] }],
  dg: [{ c: 'Confusion matrix for the 12 emails of 2026-27 Q7.', s: () => SV(360, 200, T(225, 16, 'Predicted', 'middle', 'b') + T(170, 42, 'Spam', 'middle', 'sm') + T(280, 42, 'Not spam', 'middle', 'sm') + `<text transform="rotate(-90)" x="-120" y="18" text-anchor="middle" font-size="13" fill="currentColor" stroke="none" font-weight="700">Actual</text>` + T(78, 92, 'Spam', 'end', 'sm') + T(78, 157, 'Not spam', 'end', 'sm') + `<rect x="115" y="52" width="110" height="65" class="shade g1"/><rect x="225" y="52" width="110" height="65" class="cell"/><rect x="115" y="117" width="110" height="65" class="cell"/><rect x="225" y="117" width="110" height="65" class="shade g1"/>` + T(170, 82, 'TP = 5', 'middle', 'big') + T(170, 102, 'correct', 'middle', 'tiny') + T(280, 82, 'FN = 1', 'middle', 'big') + T(280, 102, 'missed spam', 'middle', 'tiny') + T(170, 147, 'FP = 2', 'middle', 'big') + T(170, 167, 'false alarm', 'middle', 'tiny') + T(280, 147, 'TN = 4', 'middle', 'big') + T(280, 167, 'correct', 'middle', 'tiny'), 'Confusion matrix TP 5, FN 1, FP 2, TN 4') }],
  sv: [{ q: '2026-27 paper Q7 (5 marks): A spam filter is tested on 12 emails. Actual: S S S N S N S N N S N N. Predicted: S S N N S S S N N S N S. Build the confusion matrix and compute accuracy, precision, recall and F1.', a: `<p>Compare each email (table above): TP = emails 1, 2, 5, 7, 10 = <b>5</b>; FN = email 3 = <b>1</b>; FP = emails 6, 12 = <b>2</b>; TN = emails 4, 8, 9, 11 = <b>4</b>. Check: 5 + 1 + 2 + 4 = 12.</p><ul><li>Accuracy = (5 + 4)/12 = 9/12 = <b>0.75</b></li><li>Precision = 5/(5 + 2) = 5/7 = <b>0.714</b></li><li>Recall = 5/(5 + 1) = 5/6 = <b>0.833</b></li><li>F1 = 2 × 0.714 × 0.833/(0.714 + 0.833) = 1.190/1.548 = <b>0.769</b></li></ul><p>Interpretation: the filter catches 83% of spam, but 2 of its 7 spam flags are real emails (lower precision). For spam, precision matters because losing real mail is costly.</p>` },
  { q: 'TP = 40, FP = 10, FN = 5, TN = 45. Find all metrics.', a: 'Accuracy = 85/100 = 0.85; precision = 40/50 = 0.80; recall = 40/45 = 0.889; F1 = 2 × 0.8 × 0.889/1.689 = 0.842; specificity = 45/55 = 0.818.' }],
  mk: ['Swapping FP and FN.', 'Using recall formula for precision.', 'Arithmetic mean instead of harmonic mean for F1.', 'Trusting accuracy on imbalanced data.'],
  can: ['Draw and fill a confusion matrix from actual/predicted lists', 'Write all five metric formulas', 'Say when precision vs recall matters', 'Explain why accuracy can mislead']
});
