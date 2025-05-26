"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPiTicker = getPiTicker;
const axios_1 = __importDefault(require("axios"));
function getPiTicker(apiKey_1, currency_1, amount_1) {
    return __awaiter(this, arguments, void 0, function* (apiKey, currency, amount, baseUrl = 'http://localhost:3000') {
        try {
            const response = yield axios_1.default.get(`${baseUrl}/api/ticker`, {
                headers: {
                    'x-api-key': apiKey,
                },
                params: {
                    currency,
                    amount,
                },
            });
            return response.data;
        }
        catch (error) {
            if (error.response) {
                throw new Error(`API Error ${error.response.status}: ${JSON.stringify(error.response.data)}`);
            }
            throw new Error(`Unexpected error: ${error.message}`);
        }
    });
}
