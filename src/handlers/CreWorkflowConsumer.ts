import { indexer } from "envio";

indexer.onEvent({ contract: "CreWorkflowConsumer", event: "AllowedWorkflowIdSet" }, async ({ event, context }) => {
  context.CreWorkflowConsumer_AllowedWorkflowIdSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    allowedWorkflowId: event.params.allowedWorkflowId,
  });
});

indexer.onEvent({ contract: "CreWorkflowConsumer", event: "AllowedWorkflowNameSet" }, async ({ event, context }) => {
  context.CreWorkflowConsumer_AllowedWorkflowNameSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    allowedWorkflowName: event.params.allowedWorkflowName,
  });
});

indexer.onEvent({ contract: "CreWorkflowConsumer", event: "LimitedAccessLimitedCallForwarderSet" }, async ({ event, context }) => {
  context.CreWorkflowConsumer_LimitedAccessLimitedCallForwarderSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    limitedAccessLimitedCallForwarder: event.params.limitedAccessLimitedCallForwarder,
  });
});
