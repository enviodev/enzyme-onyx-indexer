import { LimitedAccessLimitedCallForwarderFactory } from "generated";

LimitedAccessLimitedCallForwarderFactory.ImplementationSet.handler(async ({ event, context }) => {
  context.LimitedAccessLimitedCallForwarderFactory_ImplementationSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    implementation: event.params.implementation,
  });
});

LimitedAccessLimitedCallForwarderFactory.ProxyDeployed.contractRegister(({ event, context }) => {
  context.addLimitedAccessLimitedCallForwarder(event.params.proxy);
});

LimitedAccessLimitedCallForwarderFactory.ProxyDeployed.handler(async ({ event, context }) => {
  context.LimitedAccessLimitedCallForwarderFactory_ProxyDeployed.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    proxy: event.params.proxy,
    shares: event.params.shares,
  });
});
