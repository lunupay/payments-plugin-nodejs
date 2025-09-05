const pkg = require('./package.json');
const LunuAPI = require('./index');

const CREDENTIALS = {
  appId: '149ec6da-f0dc-4cdf-9fb3-8ba2dc602f60',
  apiSecret: '23d93cac-000f-5000-8000-126728f15140',
};

const VERSION = `${pkg.name}+${pkg.version}`;


describe('lunu-payment', () => {
  test('getPaymentWidgetUrl | empty options', () => {
    const LAPI = new LunuAPI(CREDENTIALS);
    expect(() => {
      LAPI.getPaymentWidgetUrl();
    }).toThrow();
  });

  test('getPaymentWidgetUrl | empty confirmationToken', () => {
    const LAPI = new LunuAPI(CREDENTIALS);
    expect(() => {
      const options = {};
      LAPI.getPaymentWidgetUrl(options);
    }).toThrow();
  });

  test('getPaymentWidgetUrl | with confirmationToken', () => {
    const LAPI = new LunuAPI(CREDENTIALS);
    const url = LAPI.getPaymentWidgetUrl({
      confirmationToken: '5bd68fb4-70ed-4b0d-b470-b20bc6773f7d',
    });
    // eslint-disable-next-line
    expect(url).toBe('https://widget.lunu.io/alpha/#/?action=select&token=5bd68fb4-70ed-4b0d-b470-b20bc6773f7d&version=' + VERSION);
  });


  test('getPaymentWidgetUrl | with all options', () => {
    const LAPI = new LunuAPI(CREDENTIALS);
    const url = LAPI.getPaymentWidgetUrl({
      confirmationToken: '5bd68fb4-70ed-4b0d-b470-b20bc6773f7d',
      successUrl: 'https://example.com/payment-success',
      cancelUrl: 'https://example.com/payment-cancel',
      enableLunuGift: true,
    });
    // eslint-disable-next-line
    expect(url).toBe('https://widget.lunu.io/alpha/#/?action=select&cancel=https:%2F%2Fexample.com%2Fpayment-cancel&enableLunuGift=true&success=https:%2F%2Fexample.com%2Fpayment-success&token=5bd68fb4-70ed-4b0d-b470-b20bc6773f7d&version=' + VERSION);
  });

  test('getPaymentWidgetUrl | sandbox mode', () => {
    const LAPI = new LunuAPI({
      ...CREDENTIALS,
      sandbox: true,
    });
    const url = LAPI.getPaymentWidgetUrl({
      confirmationToken: '5bd68fb4-70ed-4b0d-b470-b20bc6773f7d',
      successUrl: 'https://example.com/payment-success',
      cancelUrl: 'https://example.com/payment-cancel',
      enableLunuGift: false,
    });
    // eslint-disable-next-line
    expect(url).toBe('https://widget.lunu.io/testing/#/?action=select&cancel=https:%2F%2Fexample.com%2Fpayment-cancel&success=https:%2F%2Fexample.com%2Fpayment-success&token=5bd68fb4-70ed-4b0d-b470-b20bc6773f7d&version=' + VERSION);
  });
});
