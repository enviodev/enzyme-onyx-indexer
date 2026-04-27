import { FeeHandlerFactory } from "generated";

FeeHandlerFactory.ImplementationSet.handler(async ({ event, context }) => {
  context.FeeHandlerFactory_ImplementationSet.set({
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

FeeHandlerFactory.ProxyDeployed.contractRegister(({ event, context }) => {
  context.addFeeHandler(event.params.proxy);
});

FeeHandlerFactory.ProxyDeployed.handler(async ({ event, context }) => {
  context.FeeHandlerFactory_ProxyDeployed.set({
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
