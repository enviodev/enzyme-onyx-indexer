import { indexer } from "envio";

indexer.onEvent({ contract: "LimitedAccessLimitedCallForwarder", event: "CallAdded" }, async ({ event, context }) => {
  context.LimitedAccessLimitedCallForwarder_CallAdded.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    target: event.params.target,
    selector: event.params.selector,
  });
});

indexer.onEvent({ contract: "LimitedAccessLimitedCallForwarder", event: "CallExecuted" }, async ({ event, context }) => {
  context.LimitedAccessLimitedCallForwarder_CallExecuted.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    sender: event.params.sender,
    target: event.params.target,
    data: event.params.data,
    value: event.params.value,
  });
});

indexer.onEvent({ contract: "LimitedAccessLimitedCallForwarder", event: "CallRemoved" }, async ({ event, context }) => {
  context.LimitedAccessLimitedCallForwarder_CallRemoved.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    target: event.params.target,
    selector: event.params.selector,
  });
});

indexer.onEvent({ contract: "LimitedAccessLimitedCallForwarder", event: "UserAdded" }, async ({ event, context }) => {
  context.LimitedAccessLimitedCallForwarder_UserAdded.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    user: event.params.user,
  });
});

indexer.onEvent({ contract: "LimitedAccessLimitedCallForwarder", event: "UserRemoved" }, async ({ event, context }) => {
  context.LimitedAccessLimitedCallForwarder_UserRemoved.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    user: event.params.user,
  });
});
