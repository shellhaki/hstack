---
name: hstack-ml
description: "Machine learning evaluation and serving. Use /hstack-ml for machine learning, training data, feature engineering, inference, model drift, classifier, model training."
metadata:
  version: "1.0.0"
---

# Machine learning evaluation and serving

Define the user decision, error costs, target availability time and a simple baseline. Split by time or entity to avoid leakage. Fit preprocessing only on training data and version features, labels, code and model together.

Compare relevant slices and rare outcomes, not just averages. Tune on validation data and retain an untouched final test. Evaluate thresholds, calibration, latency, memory and abstention for uncertain inputs.

Replay representative records through training and serving transforms and compare feature values. Test missing features and drift. Define monitoring, feedback delay and fallback to the previous model before rollout.

## Further reading

- <https://developers.google.com/machine-learning/guides/rules-of-ml/>
