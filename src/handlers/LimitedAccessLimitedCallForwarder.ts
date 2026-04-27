import { LimitedAccessLimitedCallForwarder } from "generated";

LimitedAccessLimitedCallForwarder.CallAdded.handler(async ({ event, context }) => {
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

LimitedAccessLimitedCallForwarder.CallExecuted.handler(async ({ event, context }) => {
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

LimitedAccessLimitedCallForwarder.CallRemoved.handler(async ({ event, context }) => {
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

LimitedAccessLimitedCallForwarder.UserAdded.handler(async ({ event, context }) => {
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

LimitedAccessLimitedCallForwarder.UserRemoved.handler(async ({ event, context }) => {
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
