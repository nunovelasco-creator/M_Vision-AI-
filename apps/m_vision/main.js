'use strict';
// A compatible App Kit must supply ./kit/mgu; not bundled in Startup.
const mgu=require('./kit/mgu');
mgu.run({async start(ctx){require('./host').start(ctx);}});
