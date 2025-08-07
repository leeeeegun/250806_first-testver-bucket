import packageJson from "./package.json" with { type: "json" };

const { dependencies } = packageJson;

export const mfConfig = {
  name: "react_s3_test",

  filename: "remoteEntry.js",

  exposes: {
  },

  shared: {
    ...dependencies,
    react: {
      singleton: true,
      requiredVersion: dependencies.react,
      eager: true,
    },
    'react-dom': {
      singleton: true,
      requiredVersion: dependencies['react-dom'],
      eager: true,
    },
    '@aws-sdk/client-s3': {
      singleton: true,
      requiredVersion: dependencies['@aws-sdk/client-s3'],
      eager: true,
    },
  },
};