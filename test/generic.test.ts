describe("Generic", () => {
    class GenericType<T> {
        value: T;

        constructor(value: T) {
            this.value = value;
        }
        get(): T {
            return this.value;
        }

        set(value: T) {
            this.value = value;
        }
    }

    it("should support multiple data type", async () => {
        const dataNumber = new GenericType<number>(100);

        // dataNumber.value = 'Anggy'; -> error
        // dataNumber.value = true; -> error
        expect(dataNumber.value).toBe(100);

        const dataString = new GenericType<string>("Anggy");
        // dataString.value = 200; -> error
        // dataString.value = true; -> error
        expect(dataString.value).toBe("Anggy");
    });

    function create<T>(value: T): T {
        return value;
    }

    it("should suppport function generic", async () => {
        const result: string = create<string>("Anggy");
        expect(result).toBe("Anggy");

        const result2: number = create<number>(123);
        expect(result2).toBe(123);
    });

    class Entry<K, V> {
        constructor(public key: K, public value: V) {
            this.key = key;
            this.value = value;
        }
    }

    class Third<K, V, T> {
        constructor(public first: K, public second: V, public third: T) {}
    }

    it("should support multiple generic type", async () => {
        const entry = new Entry<string, number>("Anggy", 100);
        expect(entry.value).toBe(100);
        expect(entry.key).toBe("Anggy");

        const triple = new Third<string, number, boolean>("Anggy", 100, true);
        expect(triple.first).toBe("Anggy");
        expect(triple.second).toBe(100);
        expect(triple.third).toBe(true);
    });

    it("should support optional generic type", async () => {
        const entry = new Entry("Anggy", 100);
        expect(entry.value).toBe(100);
        expect(entry.key).toBe("Anggy");
    });

    class Simplegeneric<T = string> {
        private value?: T;

        setValue(value: T) {
            this.value = value;
        }

        getValue(): T | undefined {
            return this.value;
        }
    }

    it("should create simple generic", async () => {
        // const simple = new Simplegeneric(); -> error
        const simple = new Simplegeneric();
        simple.setValue("Anggy");
        // simple.setValue(100); -> error
        // simple.setValue(true); -> error
    });

    interface Employee {
        id: string;
        name: string;
    }

    interface Manager extends Employee {
        totalEmployee: number;
    }

    interface VicePresident extends Manager {
        totalManager: number;
    }

    class EmployeeData<T extends Employee> {
        constructor(public employee: T) {}
    }

    it("should support constraint", async () => {
        const data1 = new EmployeeData<Employee>({
            id: "100",
            name: "Anggyar",
        });

        const data2 = new EmployeeData<Manager>({
            id: "101",
            name: "Anggyar",
            totalEmployee: 10,
        });

        const data3 = new EmployeeData<VicePresident>({
            id: "102",
            name: "Anggyar",
            totalEmployee: 100,
            totalManager: 10,
        });

        console.info(data1);
        console.info(data2);
        console.info(data3);

        // const data4 = new EmployeeData<string>({}) -> error
    });

    it("should support array", async () => {
        const array = new Array<string>();
        array.push("Anggy");
        array.push("John");
        // array.push(100) -> error

        expect(array.length).toBe(2);
        expect(array[0]).toBe("Anggy");
        expect(array[1]).toBe("John");
    });

    it("should support set", async () => {
        const set = new Set<string>();
        set.add("Anggy");
        set.add("John");
        set.add("Anggy"); // duplicate, will not be added again

        expect(set.size).toBe(2);
        expect(set.has("Anggy")).toBe(true);
        expect(set.has("John")).toBe(true);
    });

    it("should support map", async () => {
        const map = new Map<string, number>();

        map.set("Anggy", 100);
        map.set("John", 200);
        map.set("Anggy", 300); // duplicate key, will overwrite the value
        // map.set(100, 400); // key can be number -> error
        // map.set(100, "Anggy"); // key can be string or number -> error
    });

    async function fetchData(value: string): Promise<string> {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (value === "Anggyar") {
                    resolve("Success");
                } else {
                    reject("Invalid value");
                }
            }, 1000);
        });
    }

    it("should support promise", async () => {
        const result = await fetchData("Anggyar");
        expect(result).toBe("Success");

        try {
            await fetchData("Invalid");
        } catch (error) {
            expect(error).toBe("Invalid value");
        }
    });
});
