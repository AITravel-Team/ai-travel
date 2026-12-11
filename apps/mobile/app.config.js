module.exports = ({ config }) => {
  const qaPackage = process.env.EXPO_QA_ANDROID_PACKAGE?.trim();
  if (!qaPackage) return config;
  return {
    ...config,
    android: {
      ...(config.android ?? {}),
      package: qaPackage,
    },
  };
};
