import { indexer } from "envio";

indexer.onEvent({ contract: "ContinuousFlatRateManagementFeeTracker", event: "RateSet" }, async ({ event, context }) => {
  context.CFRMgmtFeeTracker_RateSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    rate: event.params.rate,
  });
});

indexer.onEvent({ contract: "ContinuousFlatRateManagementFeeTracker", event: "Settled" }, async ({ event, context }) => {
  context.CFRMgmtFeeTracker_Settled.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    valueDue: event.params.valueDue,
  });
});
