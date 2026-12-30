import {T,V,max,min,sat} from './core.js'

// Two-link IK with an outward elbow pole. Only touches the arm in contact.
// The original FK pose comes back as the grip is released.
export function touch(actor,side,goal,amount=1){
 if(amount<=0)return
 const {arm,elbow,hand}=actor.limbs[side<0?0:1]
 const local=arm.parent.worldToLocal(V(...goal)).sub(arm.position)
 const axis=local.clone().normalize(),l=.305,r=.353
 const dist=min(l+r-.0008,max(.087,local.length()))
 const pole=V(.62*side,-.91,-.39)
 pole.addScaledVector(axis,-axis.dot(pole)).normalize()
 const proj=(l*l+dist*dist-r*r)/(2*dist)
 const joint=axis.clone().multiplyScalar(proj).addScaledVector(pole,Math.sqrt(max(0,l*l-proj*proj)))
 const upper=joint.clone().normalize(),lower=axis.clone().multiplyScalar(dist).sub(joint).normalize()
 const down=V(0,-1,0)
 const q1=new T.Quaternion().setFromUnitVectors(down,upper)
 const q2=new T.Quaternion().setFromUnitVectors(down,lower.applyQuaternion(q1.clone().invert()))
 arm.quaternion.slerp(q1,sat(amount));elbow.quaternion.slerp(q2,sat(amount))
 hand.rotation.x*=1-amount*.77
}
