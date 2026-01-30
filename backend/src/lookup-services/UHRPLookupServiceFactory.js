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
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var sdk_1 = require("@bsv/sdk");
var UHRPLookupDocs_md_js_1 = require("./UHRPLookupDocs.md.js");
var UHRPLookupService = /** @class */ (function () {
    function UHRPLookupService(db) {
        this.admissionMode = 'locking-script';
        this.spendNotificationMode = 'none';
        this.records = db.collection('uhrp');
    }
    UHRPLookupService.prototype.getDocumentation = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, UHRPLookupDocs_md_js_1.default];
            });
        });
    };
    UHRPLookupService.prototype.getMetaData = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, {
                        name: 'UHRP Lookup Service',
                        shortDescription: 'Lookup Service for User file hosting commitment tokens'
                    }];
            });
        });
    };
    UHRPLookupService.prototype.outputAdmittedByTopic = function (payload) {
        return __awaiter(this, void 0, void 0, function () {
            var topic, txid, outputIndex, lockingScript, decoded, fields, uhrpURL, retentionPeriod, fileSize, hostIdentityKey, record;
            return __generator(this, function (_a) {
                if (payload.mode !== 'locking-script')
                    throw new Error('Invalid payload');
                topic = payload.topic, txid = payload.txid, outputIndex = payload.outputIndex, lockingScript = payload.lockingScript;
                if (topic !== 'tm_uhrp')
                    return [2 /*return*/];
                decoded = sdk_1.PushDrop.decode(lockingScript);
                fields = decoded.fields;
                uhrpURL = sdk_1.Utils.toUTF8(fields[2]);
                retentionPeriod = Number(sdk_1.Utils.toUTF8(fields[4]));
                fileSize = Number(sdk_1.Utils.toUTF8(fields[4]));
                hostIdentityKey = decoded.lockingPublicKey.toString();
                record = {
                    txid: txid,
                    outputIndex: outputIndex,
                    uhrpURL: uhrpURL,
                    retentionPeriod: retentionPeriod,
                    fileSize: fileSize,
                    hostIdentityKey: hostIdentityKey
                };
                return [2 /*return*/];
            });
        });
    };
    UHRPLookupService.prototype.outputSpent = function (payload) {
        return __awaiter(this, void 0, void 0, function () {
            var topic, txid, outputIndex, filter;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (payload.mode !== 'none')
                            throw new Error('Invalid payload');
                        topic = payload.topic, txid = payload.txid, outputIndex = payload.outputIndex;
                        if (topic !== 'tm_uhrp')
                            return [2 /*return*/];
                        filter = {
                            txid: txid,
                            outputIndex: outputIndex
                        };
                        return [4 /*yield*/, this.records.deleteOne(filter)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    UHRPLookupService.prototype.outputEvicted = function (txid, outputIndex) {
        return __awaiter(this, void 0, void 0, function () {
            var filter;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        filter = {
                            txid: txid,
                            outputIndex: outputIndex
                        };
                        return [4 /*yield*/, this.records.deleteOne(filter)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    UHRPLookupService.prototype.lookup = function (_a) {
        return __awaiter(this, arguments, void 0, function (_b) {
            var allowedFields, queryKeys, _i, queryKeys_1, key, results;
            var query = _b.query;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        // TODO 5: Validate query
                        if (typeof query !== 'object' || query === null || Array.isArray(query)) {
                            throw new Error('Query must be a valid object');
                        }
                        allowedFields = ['uhrpURL', 'retentionPeriod', 'hostIdentityKey'];
                        queryKeys = Object.keys(query);
                        for (_i = 0, queryKeys_1 = queryKeys; _i < queryKeys_1.length; _i++) {
                            key = queryKeys_1[_i];
                            if (!allowedFields.includes(key)) {
                                throw new Error("Invalid query field: ".concat(key));
                            }
                        }
                        return [4 /*yield*/, this.records.find(query).toArray()];
                    case 1:
                        results = _c.sent();
                        return [2 /*return*/, results.map(function (record) { return ({
                                txid: record.txid,
                                outputIndex: record.outputIndex
                            }); })];
                }
            });
        });
    };
    return UHRPLookupService;
}());
exports.default = (function (db) { return new UHRPLookupService(db); });
