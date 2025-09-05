// const LunuAPI = require('lunu-payment-nodejs');
const {
  getRFC3339,
} = require('mn-utils/formatTime');
const LunuAPI = require('../index');

/*
const lunuAPI = new LunuAPI({
  appId: '149ec6da-f0dc-4cdf-9fb3-8ba2dc602f60',
  apiSecret: '23d93cac-000f-5000-8000-126728f15140',
});
*/


const lunuAPI = new LunuAPI({
  sandbox: true,
  appId: '8ce43c7a-2143-467c-b8b5-fa748c598ddd',
  apiSecret: 'f1819284-031e-42ad-8832-87c0f1145696',
});

const {
  generateIdempotencyKey,
} = LunuAPI;


/*
lunuAPI
    .getPaymentsList({
      limit: 2,
    })
    .finally((error, payment) => {
      console.log('createPayment:', {
        error,
        payment,
      });
    });
*/

const paymentIdempotenceKey = generateIdempotencyKey();


lunuAPI
    .createPayment({
      email: 'customer@example.com',
      shopOrderId: '208843-42-23-842',
      amount: '100.00',
      amountOfShipping: '15.00',
      callbackUrl: 'https://website.com/api/change-status',
      description: 'Order #1',
      expires: getRFC3339(new Date((new Date()).getTime() + 36e5)),
    }, {
    // Idempotence Key (optional)
      idempotenceKey: paymentIdempotenceKey,
    })
    .finally((error, payment) => {
      console.log('createPayment:', {
        error,
        payment,
      });

      // if (error) return;

      const {
        id: paymentId,
        confirmation_token: confirmationToken,
      } = payment;

      const paymentWidgetUrl = lunuAPI.getPaymentWidgetUrl({
        confirmationToken,
        successUrl: 'https://website.com/success',
        cancelUrl: 'https://website.com/cancel',
        enableLunuGift: false,
      });
      console.log('getPaymentWidgetUrl:', paymentWidgetUrl);

      lunuAPI.getPaymentById(paymentId).finally((error, payment) => {
        console.log('getPaymentById:', {
          error,
          payment,
        });
      });

      lunuAPI.getPaymentByToken(confirmationToken).finally((error, payment) => {
        console.log('getPaymentByToken:', {
          error,
          payment,
        });
      });

      const refundIdempotenceKey = generateIdempotencyKey();

      lunuAPI.createRefund({
        paymentId,
        amount: '0.5',
        email: 'customer@example.com',
      }, {
      // Idempotence Key (optional)
        idempotenceKey: refundIdempotenceKey,
      }).finally((error, refund) => {
        console.log('createRefund:', {
          error,
          refund,
        });
      });
    });
