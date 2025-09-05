const isString = require('mn-utils/isString');
const param = require('mn-utils/param');
const extend = require('mn-utils/extend');
const {
  post,
} = require('mn-utils/node/request');
const pkg = require('./package');

const USER_AGENT = request.USER_AGENT = pkg.name + ' ' + pkg.version;


let _id = 0;
function generateIdempotencyKey() {
  return `nodejs_${1 * new Date()}_${++_id}`;
}
function step1(response) {
  return response.json().catch((error) => {
    const {
      status,
    } = response;
    if (status >= 400 && status <= 600) {
      const err = new Error(`Request returned error code: ${status}`);
      err.code = status;
      throw err;
    }
    throw error;
  });
}
function step2(body) {
  if (!body) {
    return body;
  }
  const error = body.error;
  if (error) {
    throw error;
  }
  return body.response;
}
function request(url, options) {
  options = extend({
    retry: true,
    followAllRedirects: true,
  }, options);
  options.headers = extend({
    'User-Agent': USER_AGENT,
  }, options.headers);
  return post(url, options)
      .then(step1)
      .then(step2);
}

function LunuAPI(configs) {
  configs = configs || {};
  const _self = this;
  const _appId = configs.appId || configs.app_id || '';
  const _apiSecret = configs.apiSecret || configs.api_secret || '';
  const _version = configs.sandbox ? 'testing' : 'alpha';
  const endpointUrlPrefix = `https://${_version}.lunu.io/api/v1/`;
  const widgetUrlPrefix = `https://widget.lunu.io/${_version}/#/?`;

  const _authToken = Buffer
      .from(`${_appId}:${_apiSecret}`, 'utf8')
      .toString('base64');
  const _authHeader = `Basic ${_authToken}`;

  function post(route, body, options) {
    options = options || {};
    return request(endpointUrlPrefix + route, {
      headers: {
        Authorization: _authHeader, // eslint-disable-line
        'Idempotence-Key': options.idempotenceKey || generateIdempotencyKey(),
      },
      body,
    });
  }

  _self.createPayment = (params, options) => {
    return post('payments/create', {
      shop_order_id: params.shopOrderId || params.shop_order_id,
      email: params.email,
      amount: params.amount,
      amount_of_shipping: params.amountOfShipping || params.amount_of_shipping,
      description: params.description,
      expires: params.expires,
      callback_url: params.callbackUrl || params.callback_url,
    }, options);
  };
  _self.getPaymentById = (paymentId) => {
    return request(`${endpointUrlPrefix}payments/get/${paymentId}`, {
      headers: {
        Authorization: _authHeader,
      },
    });
  };
  /*
  _self.getPaymentsList = (params) => {
    params = params || {};
    const _params = {
      limit: params.limit || 100,
    };
    const idFrom = params.idFrom;
    if (idFrom) {
      _params.id_from = idFrom;
    }
    return postRequest(`${endpointUrlPrefix}payments/list`, _params);
  };
  */
  _self.getPaymentByToken = (confirmationToken) => {
    return request(`${endpointUrlPrefix}payments/get-by-token/${confirmationToken}`);
  };
  _self.createRefund = (params, options) => {
    return post('refund/create', {
      payment_id: params.paymentId || params.payment_id,
      value_fiat: params.amount || params.value_fiat,
      email: params.email,
    }, options);
  };
  _self.getPaymentWidgetUrl = (options) => {
    const confirmationToken = options.confirmationToken || options.confirmation_token;
    if (!confirmationToken) {
      throw new Error('The confirmation token is empty');
    }
    if (!isString(confirmationToken)) {
      throw new Error('The confirmation token must be a string');
    }
    return widgetUrlPrefix + param({
      action: 'select',
      token: confirmationToken,
      success: options.successUrl || options.success_url || options.success,
      cancel: options.cancelUrl || options.cancel_url || options.cancel,
      enableLunuGift: options.enableLunuGift || null,
      version: USER_AGENT,
    });
  };
}
LunuAPI.generateIdempotencyKey = generateIdempotencyKey;

module.exports = LunuAPI.default = LunuAPI;
