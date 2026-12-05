const IS_DEV = process.env.APP_VARIANT === 'development';

export default ({ config }) => ({
    ...config,

    name: IS_DEV ? 'ExpenseFlow Dev' : config.name,

    android: {
        ...config.android,
        package: IS_DEV
            ? `${config.android.package}.dev`
            : config.android.package,
    },

    ios: {
        ...config.ios,
        bundleIdentifier: IS_DEV
            ? `${config.ios.bundleIdentifier}.dev`
            : config.ios.bundleIdentifier,
    },
});