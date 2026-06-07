# Environment Configuration in CordMail

<!-- Qwen created the original versions. Check the transcripts from 6/5/2026, 5:49:06 PM. -->

This document explains how to configure the CordMail project for different environments and credentials.

## Summary

1. **Use `NODE_ENV`** to distinguish between environments (development, production, test)
2. **Set all required variables** to communicate between services
3. **Maintain `.env` files for development** (as currently done)
4. **Use secure credential storage for production** (environment variables, secret managers)

For the most up-to-date configuration needs, see the file called `.env.example`. Copy it when you start developing:

```bash
cp .env.example .env
```

## Required integration variables

However you decide to store your environment variables, these are variables you **must** set.

### Credentials

To run the bot for development and in production you **must** set credentials to let the Discord bot  communicate between the actual Discord and email services.

```bash
DISCORD_TOKEN=your_dev_discord_token
SMTP_USER=your_dev_email@example.com
SMTP_PASS=your_dev_password
```

### Other required environment variables

You also **must** set the following environment variables:

```bash
SMTP_HOST=your_dev_smtp_host # example: https://chocobo.mxrouting.net
EMAIL_SENDER=integrations@example.com
```

Production environments have one more required variable, the email address that will get any error messages:

```bash
ERRORS_EMAIL=admin@example.com
```

## Optional environment configurations

These environment variables have defaults that can be customized:

```bash
NODE_ENV=development # customize for your environment
SMTP_PORT=587
LOG_FILE=logs/bot.log
```

## Environments

You must set which environment you are using. You should use recommended security practices for your production environment.

### Environments summary

1. **Development** - Use `.env` files with local configuration
2. **Production** - Use secure environment variables and secret management
3. **Test** - The project uses default test configuration values with mocks

### Development

You can use `.env` files for local configuration. The `.env.example` file shows the file format.

### Production

Set your environment to a production environment with `NODE_ENV`:

```bash
NODE_ENV=production
```

Store your credentials securely. You can use the `.env` file temporarily if you must, but for better security we recommend you use secure services to help store credentials at the very least. Some options are:

1. AWS Secrets Manager
2. HashiCorp Vault
3. Docker Secrets

### Testing

There is one environment variable you **must** set for testing and you can set. We recommend you set it when you run the npm script:

<!-- Check on this syntax -->
```bash
NODE_ENV=test; npm run test
```

or in a script:

<!-- Would this be in a script? -->
```bash
export NODE_ENV=test
```

You can also set it in `.env`:

```bash
NODE_ENV=test
```

For all other variables, this project provides fake values as defaults for the `test` environment. Values in `.env` will override those defaults.

## Logs

1. `development` uses /logs/bot.log to store logs
2. `test` uses /test.log to store logs
3. `production` uses /var/log/cordmail/bot.log to store logs
4. You can customize log locations with the `LOG_FILE` environment variable

### Best Practices

1. **Never commit credential files**:
   - Ensure `.env` files are in `.gitignore`
   - Use different configuration approaches for different environments

3. **Protect credential access**:
   - Use a password manager
   - Use unique passwords for each environment
   - If possible, use at least 15 characters
   - Implement proper access controls on credential storage