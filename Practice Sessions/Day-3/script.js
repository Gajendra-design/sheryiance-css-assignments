class Node {
    constructor(val) {
        this.next = null;
        this.data = val;
    }
}

class LL {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    inserAtFirst(val) {
        const node = new Node(val);
        node.next = this.head;
        this.head = node;
        this.size++;
    }

    printLL() {
        if (this.size === 0) {
            console.log("Empty LL");
            return;

        }

        let temp = this.head;
        while (temp != null) {
            process.stdout.write(`${temp.data}->`)
            temp = temp.next;
        }
        console.log('->null');

    }

    // Adding 'get' turns this method into a special "pseudo-property"
    get length() {
        return this.size;
    }

    //insetAtLast
    insertAtLast(val) {
        let node = new Node(val);

        this.size++;

        if (this.size === 0) {
            this.head = node;
            return;
        }

        let temp = this.head;

    }

    //deletAtFirst
    //DeteteAtLast
    //insertAtIndex
    //deleteAtIndex
    //dataAtPosition
}

let LL1 = new LL();

LL1.inserAtFirst(50);
LL1.inserAtFirst(40);
LL1.inserAtFirst(30);
LL1.inserAtFirst(20);
LL1.inserAtFirst(10);

LL1.printLL();

console.log(LL1.length);
