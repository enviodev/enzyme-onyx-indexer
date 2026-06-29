import { indexer } from "envio";

indexer.onEvent({ contract: "LinearCreditDebtTracker", event: "ItemAdded" }, async ({ event, context }) => {
  context.LinearCreditDebtTracker_ItemAdded.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    param_id: event.params.id,
    totalValue: event.params.totalValue,
    start: event.params.start,
    duration: event.params.duration,
    description: event.params.description,
  });
});

indexer.onEvent({ contract: "LinearCreditDebtTracker", event: "ItemRemoved" }, async ({ event, context }) => {
  context.LinearCreditDebtTracker_ItemRemoved.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    param_id: event.params.id,
  });
});

indexer.onEvent({ contract: "LinearCreditDebtTracker", event: "ItemTotalSettledUpdated" }, async ({ event, context }) => {
  context.LinearCreditDebtTracker_ItemTotalSettledUpdated.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    param_id: event.params.id,
    totalSettled: event.params.totalSettled,
  });
});
