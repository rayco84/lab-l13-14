"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SERVICE_METADATA = exports.UHRPTopicManager = exports.UHRPLookupServiceFactory = void 0;
// TODO 1: Export UHRPLookupServiceFactory for ls_uhrp
var UHRPLookupServiceFactory_1 = require("./src/lookup-services/UHRPLookupServiceFactory");
Object.defineProperty(exports, "UHRPLookupServiceFactory", { enumerable: true, get: function () { return UHRPLookupServiceFactory_1.default; } });
// TODO 2: Export UHRPTopicManager for tm_uhrp
var UHRPTopicManager_1 = require("./src/topic-managers/UHRPTopicManager");
Object.defineProperty(exports, "UHRPTopicManager", { enumerable: true, get: function () { return UHRPTopicManager_1.default; } });
// TODO 4: Export service metadata constant
exports.SERVICE_METADATA = {
    serviceFactory: 'UHRPLookupServiceFactory',
    serviceDescription: 'UHRP commitment storage and query service'
};
