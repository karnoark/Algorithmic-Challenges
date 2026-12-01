/**
 * Definition for singly-linked list.
 * class ListNode {
 *     val: number
 *     next: ListNode | null
 *     constructor(val?: number, next?: ListNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.next = (next===undefined ? null : next)
 *     }
 * }
 */

function reverseList(head: ListNode | null): ListNode | null {
    if(head == null || head.next == null) return head
    // let pointerA = head
    // let pointerB = head.next
    // while(pointerB){
    //     let pointerC = pointerB.next
    //     pointerB.next = pointerA
    //     pointerA = pointerB
    //     pointerB = pointerC
    // }
    // return pointerA

    let pointerA = null
    let pointerB = head
    while(pointerB.next){
        let pointerC = pointerB.next
        pointerB.next = pointerA
        pointerA = pointerB
        pointerB = pointerC
    }
    pointerB.next = pointerA
    return pointerB
};