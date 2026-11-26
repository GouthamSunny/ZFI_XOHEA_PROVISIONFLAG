sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"zfixoheaprovisionflag/test/integration/pages/XOHEAUBPList.gen",
	"zfixoheaprovisionflag/test/integration/pages/XOHEAUBPObjectPage.gen"
], function (JourneyRunner, XOHEAUBPListGenerated, XOHEAUBPObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('zfixoheaprovisionflag') + '/test/flp.html#app-preview',
        pages: {
			onTheXOHEAUBPListGenerated: XOHEAUBPListGenerated,
			onTheXOHEAUBPObjectPageGenerated: XOHEAUBPObjectPageGenerated
        },
        async: true
    });

    return runner;
});

